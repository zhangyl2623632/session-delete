/**
 * Host half of the "Delete session" plugin.
 *
 * DSH has no public session-deletion seam, so this plugin permanently removes
 * a stored session by deleting its JSONL log directory. A live session is
 * archived by the Host first, then queued for permanent removal on the next
 * Host start. The Client half talks to this service through the generic
 * Connection RPC channel at `sessionDeleteAdmin/delete`.
 */
import { promises as fs } from 'node:fs'
import path from 'node:path'
import os from 'node:os'

const SERVICE_KEY = 'sessionDeleteAdmin'
const REMOTE_METHOD_DESCRIPTOR = '@deepseek-ai/dsh-typert-protocol/remote-methods'
const SESSION_FILE_PATTERN = /^session(?:\.v\d+)?\.jsonl(?:\.zstd)?$/u
const TRIGGERS = new Set(['menu', 'header', 'shortcut', 'batch', 'startup', 'unknown'])

function resolveDshHome() {
  return process.env.DSH_HOME || path.join(os.homedir(), '.dsh')
}

function pendingFile() {
  return path.join(resolveDshHome(), 'session-delete-pending.json')
}

function hasLiveSession(ctx, sessionId) {
  return ctx.agents.get(sessionId) !== undefined || ctx.sessions.get(sessionId) !== undefined
}

function failure(code, message) {
  return { ok: false, code, ...(message === undefined ? {} : { message }) }
}

function isJsonlLocation(location) {
  return location !== null
    && typeof location === 'object'
    && location.kind === 'jsonl'
    && typeof location.path === 'string'
    && path.isAbsolute(location.path)
    && SESSION_FILE_PATTERN.test(path.basename(location.path))
}

class SessionDeleteAdmin {
  constructor(ctx) {
    this.ctx = ctx
    this.chain = Promise.resolve()
    this.typertRemote = Object.freeze({
      service: this,
      serviceKey: SERVICE_KEY,
      namespace: SERVICE_KEY,
    })
  }

  enqueue(task) {
    const run = this.chain.then(task, task)
    this.chain = run.then(() => undefined, () => undefined)
    return run
  }

  async delete(sessionId, trigger) {
    if (typeof sessionId !== 'string' || sessionId.length === 0 || sessionId.length > 512) {
      return failure('invalid-request', 'A non-empty session id is required.')
    }
    const source = typeof trigger === 'string' && TRIGGERS.has(trigger) ? trigger : 'unknown'
    let result
    try {
      result = await this.enqueue(() => this.deleteOne(sessionId))
    } catch (error) {
      console.warn('[session-delete] delete failed:', error)
      result = failure('delete-failed', error instanceof Error ? error.message : String(error))
    }
    await this.recordAudit({
      sessionId,
      trigger: source,
      ok: result.ok === true,
      mode: result.mode ?? null,
      code: result.code ?? null,
    })
    return result
  }

  async deleteOne(sessionId) {
    const scheduled = await this.scheduledPresence(sessionId)
    if (scheduled === 'unknown') {
      return failure('delete-failed', 'Could not check scheduled tasks for this session.')
    }
    if (scheduled === 'present') {
      return failure('session-scheduled', 'A scheduled task still targets this session.')
    }
    if (hasLiveSession(this.ctx, sessionId)) {
      return await this.queueLive(sessionId)
    }

    const snapshot = await this.ctx.sessionPersistence.stat(sessionId)
    if (snapshot === undefined) {
      return failure('session-not-found', 'The session does not exist.')
    }
    if (!isJsonlLocation(snapshot.location)) {
      return failure('session-empty', 'The session has no removable JSONL log.')
    }

    const sessionDir = path.dirname(snapshot.location.path)
    const projectName = path.basename(path.dirname(sessionDir))
    if (!((projectName.startsWith('--') && projectName.endsWith('--')) || projectName === '_no-cwd')) {
      return failure('session-unsupported', 'Unexpected session storage layout.')
    }
    if (hasLiveSession(this.ctx, sessionId)) {
      return await this.queueLive(sessionId)
    }

    const stat = await fs.stat(snapshot.location.path).catch((error) => {
      if (error && error.code === 'ENOENT') return null
      throw error
    })
    if (stat === null) {
      return failure('session-not-found', 'The session log no longer exists.')
    }
    if (!stat.isFile()) {
      return failure('delete-failed', 'The session log is not a regular file.')
    }

    await fs.rm(sessionDir, { recursive: true, force: false })
    await this.removePending(sessionId)
    return { ok: true, mode: 'deleted' }
  }

  /**
   * Archive a live Session first, then queue its log for removal at the next
   * Host start. The archive is durable before the queue write, so a failed
   * archive never leaves an unseen pending deletion behind.
   */
  async queueLive(sessionId) {
    const registry = this.ctx.get('workspaceRegistry')
    if (!registry || typeof registry.archiveSession !== 'function') {
      return failure('session-live', 'The session is live and cannot be archived right now.')
    }
    try {
      await registry.archiveSession(sessionId, { stopActivity: true })
    } catch (error) {
      console.warn('[session-delete] archiving a live session failed:', error)
      return failure('archive-failed', error instanceof Error ? error.message : String(error))
    }
    await this.addPending(sessionId)
    return { ok: true, mode: 'pending' }
  }

  async recordAudit(entry) {
    try {
      const line = JSON.stringify({ at: new Date().toISOString(), ...entry })
      const file = path.join(resolveDshHome(), 'session-delete.log')
      await fs.mkdir(path.dirname(file), { recursive: true })
      await fs.appendFile(file, `${line}\n`, 'utf8')
    } catch (error) {
      console.warn('[session-delete] could not write the audit log:', error)
    }
  }

  async scheduledPresence(sessionId) {
    const schedule = this.ctx.get('schedule')
    if (!schedule || typeof schedule.catalog !== 'function') return 'none'
    try {
      const entries = await schedule.catalog()
      if (!Array.isArray(entries)) return 'unknown'
      const referenced = entries.some(entry => entry !== null
        && typeof entry === 'object'
        && entry.status !== 'ended'
        && entry.target !== null
        && typeof entry.target === 'object'
        && entry.target.sessionId === sessionId)
      return referenced ? 'present' : 'none'
    } catch (error) {
      console.warn('[session-delete] cannot read scheduled tasks:', error)
      return 'unknown'
    }
  }

  async readPending() {
    try {
      const raw = await fs.readFile(pendingFile(), 'utf8')
      const parsed = JSON.parse(raw)
      const ids = parsed !== null && typeof parsed === 'object' && Array.isArray(parsed.sessionIds)
        ? parsed.sessionIds
        : []
      return [...new Set(ids.filter(id => typeof id === 'string' && id.length > 0))]
    } catch (error) {
      if (error && error.code === 'ENOENT') return []
      console.warn('[session-delete] cannot read the pending list:', error)
      return []
    }
  }

  async writePending(sessionIds) {
    const ids = [...new Set(sessionIds)]
    const file = pendingFile()
    if (ids.length === 0) {
      await fs.rm(file, { force: true })
      return
    }
    await fs.mkdir(path.dirname(file), { recursive: true })
    const temporary = `${file}.${process.pid}.${Date.now()}.tmp`
    await fs.writeFile(temporary, JSON.stringify({ version: 1, sessionIds: ids }, null, 2), 'utf8')
    try {
      await fs.rename(temporary, file)
    } catch (error) {
      await fs.rm(temporary, { force: true }).catch(() => undefined)
      throw error
    }
  }

  async addPending(sessionId) {
    const ids = await this.readPending()
    if (!ids.includes(sessionId)) await this.writePending([...ids, sessionId])
  }

  async removePending(sessionId) {
    const ids = await this.readPending()
    if (ids.includes(sessionId)) await this.writePending(ids.filter(id => id !== sessionId))
  }

  async drainPending() {
    return await this.enqueue(async () => {
      const ctx = this.ctx
      const pending = await this.readPending()
      if (pending.length === 0) return
      const remaining = []
      for (const sessionId of pending) {
        try {
          if (hasLiveSession(ctx, sessionId)) {
            remaining.push(sessionId)
            continue
          }
          const scheduled = await this.scheduledPresence(sessionId)
          if (scheduled !== 'none') {
            remaining.push(sessionId)
            continue
          }
          const snapshot = await ctx.sessionPersistence.stat(sessionId)
          if (snapshot === undefined) continue
          if (!isJsonlLocation(snapshot.location)) {
            remaining.push(sessionId)
            continue
          }
          const sessionDir = path.dirname(snapshot.location.path)
          const projectName = path.basename(path.dirname(sessionDir))
          if (!((projectName.startsWith('--') && projectName.endsWith('--')) || projectName === '_no-cwd')) {
            remaining.push(sessionId)
            continue
          }
          await fs.rm(sessionDir, { recursive: true, force: false })
          await this.recordAudit({
            sessionId,
            trigger: 'startup',
            ok: true,
            mode: 'deleted',
            code: null,
          })
        } catch (error) {
          console.warn('[session-delete] pending session cleanup failed:', error)
          remaining.push(sessionId)
          await this.recordAudit({
            sessionId,
            trigger: 'startup',
            ok: false,
            mode: null,
            code: 'delete-failed',
          })
        }
      }
      await this.writePending(remaining)
    })
  }
}

Object.defineProperty(SessionDeleteAdmin.prototype, REMOTE_METHOD_DESCRIPTOR, {
  configurable: true,
  value: Object.freeze({
    version: 1,
    methods: Object.freeze([
      Object.freeze({
        method: 'delete',
        invocation: Object.freeze({ kind: 'direct' }),
        resources: Object.freeze({
          session: sessionId => sessionId,
        }),
      }),
    ]),
  }),
})

export const inject = ['sessionPersistence', 'sessions', 'agents', 'workspaceRegistry']

export function apply(ctx) {
  const service = new SessionDeleteAdmin(ctx)
  ctx.provide(SERVICE_KEY, service)
  ctx.inject(['workspaceRegistry'], (scope) => {
    scope.effect(() => {
      const timer = setTimeout(() => {
        void service.drainPending().catch((error) => {
          console.warn('[session-delete] pending cleanup failed:', error)
        })
      }, 0)
      if (typeof timer.unref === 'function') timer.unref()
      return () => clearTimeout(timer)
    }, 'session-delete: pending cleanup')
  })
}
