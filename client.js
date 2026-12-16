window.__ModuleLoader__.load({
  id: '@local/session-delete',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'sessionDelete'
    const RPC_ENDPOINT = 'sessionDeleteAdmin/delete'
    const ICON_KEY = 'sessionDelete.trash'
    const SHORTCUT_ID = 'session.delete'
    const PANEL_ID = 'session-delete-history'

    const EN = {
      'menu.delete': 'Delete session',
      'menu.aria': 'Session actions',
      'shortcut.label': 'Delete current session',
      'shortcut.noSession': 'Select a session first',
      'shortcut.empty': 'This session has no saved history to delete',
      'shortcut.closeDialog': 'Close the open dialog first',
      'shortcut.closePanel': 'Close the open panel to return to the session',
      'shortcut.subagent': 'Nested sessions cannot be deleted with this shortcut',
      'confirm.title': 'Delete session',
      'confirm.description': '“{title}” will be permanently deleted, including its local session log; this cannot be undone or recovered in the app. If the session is still active, its running work is stopped and the session is archived first; its log is permanently deleted on the next DSH start (unarchiving it before then does not cancel that removal).',
      'confirm.note': 'Only the session log is cleaned up. Attachments, subagent logs, projection caches, sidebar order, pins and archive state, and files in the working directory remain. No recycle copy is kept, so export a backup first if you need one.',
      'confirm.batchTitle': 'Delete {n} sessions',
      'confirm.batchDescription': 'The {n} selected sessions will be permanently deleted: their local session logs are removed and this cannot be undone or recovered in the app. Any session still active stops its running work and is archived first; its log is permanently deleted on the next DSH start (unarchiving it before then does not cancel that removal).',
      'confirm.delete': 'Delete',
      'confirm.deleteBatch': 'Delete {n} sessions',
      'confirm.deleting': 'Deleting…',
      'confirm.deletingProgress': 'Deleting {done} of {total}…',
      'confirm.cancel': 'Cancel',
      'confirm.close': 'Close',
      'untitled': 'Untitled',
      'error.scheduled': 'A scheduled task still uses this session. Remove that task first.',
      'error.notFound': 'This session no longer exists.',
      'error.empty': 'This session has no saved history to delete.',
      'error.unsupported': 'The current session storage backend does not support deletion.',
      'error.archiveFailed': 'Could not stop and archive the active session. Nothing was deleted.',
      'error.live': 'This active session cannot be archived right now. Try again.',
      'error.cleanup': 'The session was removed, but the sidebar could not be updated. Refresh the page.',
      'error.failed': 'Could not delete the session. Try again.',
      'toast.deleted': 'Session deleted',
      'toast.pending': 'Session archived; its log will be permanently deleted on the next DSH start',
      'result.title': 'Batch delete finished',
      'result.summary': '{deleted} deleted; {pending} archived for cleanup; {failed} failed.',
      'result.retry': 'Retry failed',
      'result.close': 'Close',
      'history.lede': 'Select sessions to remove. Archived sessions are not listed; restore them from the sidebar filter first.',
      'history.selectAll': 'Select all',
      'history.count': '{selected} selected of {total}',
      'history.deleteSelected': 'Delete selected ({n})',
      'history.exportSelected': 'Export backups ({n})',
      'history.exporting': 'Exporting…',
      'history.exportDone': 'Started {n} backup downloads.',
      'history.exportFailed': 'Failed to start {n} backup downloads.',
      'history.exportMixed': 'Started {ok} backup downloads; {failed} failed.',
      'history.exportHint': 'Each selected Session downloads as a ZIP backup. Your browser may ask to allow multiple downloads.',
      'history.empty': 'No deletable sessions.',
      'panel.history': 'History management',
      'menu.history': 'Manage history…',
    }

    const ZH = {
      'menu.delete': '删除会话',
      'menu.aria': '会话操作',
      'shortcut.label': '删除当前会话',
      'shortcut.noSession': '请先选择一个会话',
      'shortcut.empty': '当前会话没有可删除的记录',
      'shortcut.closeDialog': '请先关闭打开的对话框',
      'shortcut.closePanel': '请先关闭打开的面板，返回会话',
      'shortcut.subagent': '无法用快捷键删除嵌套会话',
      'confirm.title': '删除会话',
      'confirm.description': '“{title}”会被永久删除，包括本地会话日志，应用内无法撤销或恢复。如果会话仍在使用中，会先停止正在运行的工作并归档；下次启动 DSH 时会永久删除日志（在此之前取消归档也不会取消删除）。',
      'confirm.note': '只会清理会话日志；附件、子代理会话日志、投影缓存、侧栏排序、置顶和归档记录，以及工作目录里的文件都会保留。不会保留回收副本，如需备份请先导出。',
      'confirm.batchTitle': '删除 {n} 个会话',
      'confirm.batchDescription': '选中的 {n} 个会话会被永久删除：会移除它们的本地会话日志，应用内无法撤销或恢复。仍在使用中的会话会先停止正在运行的工作并归档；下次启动 DSH 时会永久删除日志（在此之前取消归档也不会取消删除）。',
      'confirm.delete': '删除',
      'confirm.deleteBatch': '删除 {n} 个会话',
      'confirm.deleting': '正在删除…',
      'confirm.deletingProgress': '正在删除 {done}/{total}…',
      'confirm.cancel': '取消',
      'confirm.close': '关闭',
      'untitled': '未命名',
      'error.scheduled': '此会话仍被定时任务引用，请先删除相关任务。',
      'error.notFound': '会话已不存在。',
      'error.empty': '当前会话没有可删除的记录。',
      'error.unsupported': '当前的会话存储方式不支持删除。',
      'error.archiveFailed': '无法停止并归档正在使用的会话，未删除任何内容。',
      'error.live': '当前无法归档这个正在使用的会话，请稍后重试。',
      'error.cleanup': '会话已删除，但侧栏未能刷新，请刷新页面。',
      'error.failed': '删除失败，请重试。',
      'toast.deleted': '会话已删除',
      'toast.pending': '已归档会话，下次启动 DSH 时会永久删除日志',
      'result.title': '批量删除完成',
      'result.summary': '已删除 {deleted} 个；归档待清理 {pending} 个；失败 {failed} 个。',
      'result.retry': '重试失败项',
      'result.close': '关闭',
      'history.lede': '选择要删除的会话。已归档的会话不在此列出，需先在侧栏的“已归档”筛选中恢复。',
      'history.selectAll': '全选',
      'history.count': '已选 {selected} / 共 {total}',
      'history.deleteSelected': '删除选中（{n}）',
      'history.exportSelected': '导出备份（{n}）',
      'history.exporting': '正在导出…',
      'history.exportDone': '已开始下载 {n} 个备份。',
      'history.exportFailed': '有 {n} 个备份未能开始下载。',
      'history.exportMixed': '已开始下载 {ok} 个备份，{failed} 个失败。',
      'history.exportHint': '每个选中会话会下载为一个 ZIP 备份，浏览器可能询问是否允许多个下载。',
      'history.empty': '没有可删除的会话。',
      'panel.history': '历史对话管理',
      'menu.history': '管理历史对话…',
    }

    const CSS = `
.sd-root{pointer-events:auto;position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:max(24px,var(--dsh-frame-overlay-top,24px)) 24px}
.sd-mask{position:absolute;inset:var(--dsh-frame-chrome-top,0px) 0 0;background:var(--dsw-alias-bg-mask-1);backdrop-filter:var(--dsw-mask-blur)}
.sd-dialog{box-sizing:border-box;position:relative;z-index:1;display:flex;flex-direction:column;gap:20px;width:min(380px,100%);max-height:100%;padding:0 0 24px;overflow:hidden;border-radius:var(--dsw-radius-panel);background:var(--dsw-alias-bg-layer-2);box-shadow:var(--dsw-elevation-prominent)}
.sd-dialog:focus{outline:none}
.sd-content{display:flex;flex-direction:column;width:100%;min-height:0;overflow-y:auto}
.sd-header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:22px 24px 12px}
.sd-title{margin:0;font-size:16px;line-height:24px;font-weight:500;color:var(--dsw-alias-label-primary)}
.sd-close{flex:none;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:none;border-radius:var(--dsw-radius-sm);background:transparent;cursor:pointer;color:var(--dsw-alias-label-secondary)}
.sd-description{margin:0;padding:0 24px;font-size:14px;line-height:22px;font-weight:400;color:var(--dsw-alias-label-primary)}
.sd-note{margin:12px 24px 0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.sd-error{margin:8px 24px 0;font-size:12px;line-height:18px;color:var(--dsw-alias-state-error-primary)}
.sd-status{margin:8px 24px 0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.sd-failures{list-style:none;margin:0;padding:0 24px;max-height:180px;overflow-y:auto}
.sd-failure{display:flex;flex-direction:column;gap:2px;padding:8px 0;border-bottom:1px solid var(--dsw-alias-border-l1);font-size:12px;line-height:18px}
.sd-failure:last-child{border-bottom:0}
.sd-failure-title{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-primary)}
.sd-failure-error{color:var(--dsw-alias-state-error-primary)}
.sd-footer{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:0 24px}
.sd-button{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:4px;height:36px;padding:0 14px;border:none;border-radius:var(--dsw-radius-md);cursor:pointer;font:inherit;font-size:14px;line-height:22px;color:var(--dsw-alias-label-primary);background:transparent}
.sd-button:disabled{cursor:not-allowed;opacity:.4}
.sd-button:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.sd-outline{border:.5px solid transparent;box-shadow:inset 0 0 0 var(--dsh-hairline-width,.5px) var(--dsh-button-outline-color,var(--dsw-alias-border-l3))}
.sd-delete:not(:disabled){color:var(--dsw-alias-state-error-primary)}
@media (hover:hover){.sd-outline:hover:not(:disabled),.sd-close:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}}
@keyframes sd-fade{from{opacity:0}to{opacity:1}}
.sd-mask,.sd-dialog{animation:sd-fade var(--ds-transition-duration) var(--ds-ease-in-out)}
@media (prefers-reduced-motion:reduce){.sd-mask,.sd-dialog{animation:none}}
.sd-page{box-sizing:border-box;height:100%;overflow:auto;padding:32px 40px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary)}
.sd-page-inner{max-width:920px;margin:0 auto}
.sd-page-title{margin:0 0 8px;font-size:20px;line-height:28px;font-weight:600;color:var(--dsw-alias-label-primary)}
.sd-page-lede{margin:0 0 20px;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}
.sd-toolbar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 0;border-top:1px solid var(--dsw-alias-border-l1);border-bottom:1px solid var(--dsw-alias-border-l1)}
.sd-check-label{display:inline-flex;align-items:center;gap:8px;font-size:13px;line-height:20px;color:var(--dsw-alias-label-primary);cursor:pointer}
.sd-checkbox{width:16px;height:16px;margin:0;accent-color:var(--dsw-alias-brand-primary);cursor:pointer}
.sd-toolbar-spacer{flex:1}
.sd-toolbar-count{font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.sd-row{display:flex;align-items:center;gap:12px;padding:12px 4px;border-bottom:1px solid var(--dsw-alias-border-l1)}
.sd-row:hover{background:var(--dsw-alias-interactive-bg-hover)}
.sd-row-main{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}
.sd-row-title{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;line-height:20px;color:var(--dsw-alias-label-primary)}
.sd-row-meta{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.sd-empty{padding:32px 0;text-align:center;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}
`

    function TrashGlyph({ size = 16, className }) {
      return h('svg', {
        viewBox: '0 0 24 24',
        width: size,
        height: size,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
        className,
      },
      h('path', { d: 'M4 7h16' }),
      h('path', { d: 'M9 7V4.8A1.3 1.3 0 0 1 10.3 3.5h3.4A1.3 1.3 0 0 1 15 4.8V7' }),
      h('path', { d: 'M6.7 7l.8 12.2a1.4 1.4 0 0 0 1.4 1.3h6.2a1.4 1.4 0 0 0 1.4-1.3L17.3 7' }),
      h('path', { d: 'M10.2 11v6M13.8 11v6' }))
    }

    function CloseGlyph({ size = 14, className }) {
      return h('svg', {
        viewBox: '0 0 24 24',
        width: size,
        height: size,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        'aria-hidden': true,
        focusable: 'false',
        className,
      },
      h('path', { d: 'M5 5l14 14M19 5L5 19' }))
    }

    function HistoryPanelIcon({ size = 16 }) {
      return h(TrashGlyph, { size })
    }

    function createStore() {
      let state = { kind: null, targets: [], busy: false, error: null, progress: null, result: null }
      const listeners = new Set()
      return {
        get: () => state,
        subscribe(listener) {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        set(patch) {
          state = Object.assign({}, state, patch)
          for (const listener of Array.from(listeners)) {
            try { listener() } catch (error) { void error }
          }
        },
      }
    }

    function useStore(store) {
      const [state, setState] = React.useState(() => store.get())
      React.useEffect(() => {
        const sync = () => setState(store.get())
        sync()
        return store.subscribe(sync)
      }, [store])
      return state
    }

    function useObservable(observable) {
      const [value, setValue] = React.useState(() => observable.getSnapshot())
      React.useEffect(() => {
        const sync = () => setValue(observable.getSnapshot())
        sync()
        return observable.subscribe(sync)
      }, [observable])
      return value
    }

    function useLocale(ctx) {
      const [, setTick] = React.useState(0)
      React.useEffect(() => {
        const locale = ctx.get('locale')
        if (!locale || typeof locale.subscribe !== 'function') return undefined
        return locale.subscribe(() => setTick(value => value + 1))
      }, [ctx])
      return ctx.locale.bind(NS)
    }

    function createDialog(ctx, store, confirmDelete, retryFailed) {
      return function DeleteDialogView(props) {
        const state = useStore(store)
        const t = useLocale(ctx)
        const Portal = props.useDocumentPortal()
        const dialogRef = React.useRef(null)
        const cancelRef = React.useRef(null)
        const previousFocus = React.useRef(null)
        const open = state.kind !== null
        const busy = state.busy
        const isBatch = state.kind === 'batch'
        const result = state.result

        React.useEffect(() => {
          if (!open) return undefined
          const document = dialogRef.current ? dialogRef.current.ownerDocument : null
          previousFocus.current = document ? document.activeElement : null
          const timer = window.setTimeout(() => {
            if (cancelRef.current) cancelRef.current.focus()
          }, 0)
          return () => {
            window.clearTimeout(timer)
            const previous = previousFocus.current
            previousFocus.current = null
            if (previous && previous.isConnected && typeof previous.focus === 'function') previous.focus()
          }
        }, [open])

        React.useEffect(() => {
          if (!open || busy) return undefined
          const document = dialogRef.current ? dialogRef.current.ownerDocument : null
          const active = document ? document.activeElement : null
          if (dialogRef.current && active && dialogRef.current.contains(active)) return undefined
          const timer = window.setTimeout(() => {
            if (cancelRef.current) cancelRef.current.focus()
          }, 0)
          return () => window.clearTimeout(timer)
        }, [busy, open])

        if (!open) return null
        const close = () => {
          if (busy) return
          store.set({ kind: null, targets: [], busy: false, error: null, progress: null, result: null })
        }
        const onKeyDown = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            close()
            return
          }
          if (event.key !== 'Tab' || !dialogRef.current) return
          const document = dialogRef.current.ownerDocument
          const buttons = Array.from(dialogRef.current.querySelectorAll('button:not(:disabled)'))
          if (buttons.length === 0) {
            event.preventDefault()
            return
          }
          const first = buttons[0]
          const last = buttons[buttons.length - 1]
          const active = document.activeElement
          const inside = dialogRef.current.contains(active)
          if (event.shiftKey && (!inside || active === first || active === dialogRef.current)) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && (!inside || active === last || active === dialogRef.current)) {
            event.preventDefault()
            first.focus()
          }
        }
        const targetTitle = (state.targets[0]?.title && state.targets[0].title.trim()) || t('untitled')
        const title = result
          ? t('result.title')
          : isBatch
            ? t('confirm.batchTitle', { n: state.targets.length })
            : t('confirm.title')
        const description = result
          ? t('result.summary', { deleted: result.deleted, pending: result.pending, failed: result.failures.length })
          : isBatch
            ? t('confirm.batchDescription', { n: state.targets.length })
            : t('confirm.description', { title: targetTitle })
        const note = result ? null : t('confirm.note')
        const status = busy
          ? isBatch
            ? t('confirm.deletingProgress', { done: state.progress?.done ?? 0, total: state.targets.length })
            : t('confirm.deleting')
          : null
        const failures = result ? result.failures : []
        const titleId = 'session-delete-title'
        const descriptionId = 'session-delete-description'
        const noteId = 'session-delete-note'

        return h(Portal, null,
          h('style', { key: 'session-delete-style' }, CSS),
          h('div', { className: 'sd-root', role: 'presentation' },
            h('div', {
              className: 'sd-mask',
              'aria-hidden': true,
              onClick: close,
            }),
            h('div', {
              ref: dialogRef,
              className: 'sd-dialog',
              role: 'dialog',
              'aria-modal': 'true',
              'aria-labelledby': titleId,
              'aria-describedby': note === null ? descriptionId : `${descriptionId} ${noteId}`,
              'aria-busy': busy ? 'true' : undefined,
              tabIndex: -1,
              onKeyDown,
            },
            h('div', { className: 'sd-content' },
              h('div', { className: 'sd-header' },
                h('h2', { className: 'sd-title', id: titleId }, title),
                h('button', {
                  type: 'button',
                  className: 'sd-close',
                  'aria-label': t('confirm.close'),
                  onClick: close,
                }, h(CloseGlyph)),
              ),
              h('p', { className: 'sd-description', id: descriptionId }, description),
              note === null ? null : h('p', { className: 'sd-note', id: noteId }, note),
              failures.length === 0
                ? null
                : h('ul', { className: 'sd-failures' },
                  failures.map((failure, index) => h('li', {
                    key: `${failure.sessionId}-${index}`,
                    className: 'sd-failure',
                  },
                  h('span', { className: 'sd-failure-title' }, failure.title || t('untitled')),
                  h('span', { className: 'sd-failure-error' }, failure.error)))),
              state.error
                ? h('p', { className: 'sd-error', role: 'alert' }, state.error)
                : null,
              status === null
                ? null
                : h('div', { className: 'sd-status', role: 'status' }, status),
            ),
            result === null
              ? h('div', { className: 'sd-footer' },
                h('button', {
                  ref: cancelRef,
                  type: 'button',
                  className: 'sd-button sd-outline',
                  disabled: busy,
                  onClick: close,
                }, t('confirm.cancel')),
                h('button', {
                  type: 'button',
                  className: 'sd-button sd-outline sd-delete',
                  disabled: busy,
                  onClick: () => { void confirmDelete() },
                }, isBatch ? t('confirm.deleteBatch', { n: state.targets.length }) : t('confirm.delete')),
              )
              : h('div', { className: 'sd-footer' },
                h('button', {
                  ref: cancelRef,
                  type: 'button',
                  className: 'sd-button sd-outline',
                  onClick: close,
                }, t('result.close')),
                failures.length === 0
                  ? null
                  : h('button', {
                    type: 'button',
                    className: 'sd-button sd-outline sd-delete',
                    onClick: () => { void retryFailed() },
                  }, t('result.retry')),
              ),
            ),
          ),
        )
      }
    }

    function createHistoryPage(ctx, openBatchDelete) {
      return function HistoryPageView() {
        const t = useLocale(ctx)
        const sessions = useObservable(ctx.sessions.list)
        const workspaces = useObservable(ctx.workspaces.list)
        const [selected, setSelected] = React.useState(() => new Set())
        const [exporting, setExporting] = React.useState(false)
        const selectAllRef = React.useRef(null)
        const pageRef = React.useRef(null)

        const rows = React.useMemo(() => {
          const archived = new Set(workspaces.archivedSessionIds)
          return Object.values(sessions.byId)
            .filter(row => row
              && !row.blank
              && row.origin !== 'subagent'
              && row.origin !== 'side'
              && !archived.has(row.id))
            .sort((left, right) => (right.updatedAt ?? 0) - (left.updatedAt ?? 0))
        }, [sessions, workspaces])
        const rowIds = React.useMemo(() => rows.map(row => row.id), [rows])

        React.useEffect(() => {
          setSelected(previous => {
            if (previous.size === 0) return previous
            let changed = false
            const next = new Set()
            for (const id of previous) {
              if (rowIds.includes(id)) next.add(id)
              else changed = true
            }
            return changed ? next : previous
          })
        }, [rowIds])

        React.useEffect(() => {
          if (selectAllRef.current) {
            selectAllRef.current.indeterminate = selected.size > 0 && selected.size < rows.length
          }
        }, [selected, rows.length])

        const allSelected = rows.length > 0 && selected.size === rows.length
        const toggleRow = (id) => {
          setSelected(previous => {
            const next = new Set(previous)
            if (next.has(id)) next.delete(id)
            else next.add(id)
            return next
          })
        }
        const toggleAll = () => {
          setSelected(allSelected ? new Set() : new Set(rowIds))
        }
        const startBatchDelete = () => {
          const targets = rows
            .filter(row => selected.has(row.id))
            .map(row => ({
              sessionId: row.id,
              title: typeof row.displayTitle === 'string' ? row.displayTitle : '',
            }))
          if (targets.length > 0) openBatchDelete(targets)
        }
        const exportSelected = async () => {
          if (exporting) return
          const selectedRows = rows.filter(row => selected.has(row.id))
          if (selectedRows.length === 0) return
          setExporting(true)
          let started = 0
          let failed = 0
          try {
            const page = pageRef.current
            const document = page ? page.ownerDocument : null
            const view = document && document.defaultView ? document.defaultView : window
            for (const row of selectedRows) {
              const query = new URLSearchParams({ sessionId: row.id, includeDescendants: 'true' })
              const route = `api/session.export?${query.toString()}`
              try {
                const response = await view.fetch(route, {
                  method: 'HEAD',
                  credentials: 'same-origin',
                })
                if (!response.ok) {
                  failed += 1
                  continue
                }
                const anchor = document.createElement('a')
                anchor.href = route
                anchor.download = `dsh-session-${String(row.id).replace(/[^A-Za-z0-9_-]/g, '_')}.zip`
                anchor.click()
                started += 1
              } catch (error) {
                console.warn('[session-delete] backup download failed:', error)
                failed += 1
              }
            }
          } finally {
            setExporting(false)
          }
          try {
            const message = failed === 0
              ? t('history.exportDone', { n: started })
              : started === 0
                ? t('history.exportFailed', { n: failed })
                : t('history.exportMixed', { ok: started, failed })
            ctx.contextMenus.notify(message, failed === 0)
          } catch (error) {
            void error
          }
        }
        const rowMeta = (row) => {
          const parts = []
          if (typeof row.cwd === 'string' && row.cwd !== '') parts.push(row.cwd)
          if (typeof row.updatedAt === 'number' && Number.isFinite(row.updatedAt)) {
            parts.push(new Date(row.updatedAt).toLocaleString())
          }
          return parts.join('  ·  ')
        }

        return h(React.Fragment, null,
          h('style', { key: 'session-delete-style' }, CSS),
          h('div', { className: 'sd-page', ref: pageRef },
            h('div', { className: 'sd-page-inner' },
              h('h1', { className: 'sd-page-title' }, t('panel.history')),
              h('p', { className: 'sd-page-lede' }, t('history.lede')),
              h('div', { className: 'sd-toolbar' },
                h('label', { className: 'sd-check-label' },
                  h('input', {
                    ref: selectAllRef,
                    type: 'checkbox',
                    className: 'sd-checkbox',
                    checked: allSelected,
                    disabled: rows.length === 0,
                    onChange: toggleAll,
                  }),
                  t('history.selectAll'),
                ),
                h('span', { className: 'sd-toolbar-count' }, t('history.count', {
                  selected: selected.size,
                  total: rows.length,
                })),
                h('span', { className: 'sd-toolbar-spacer' }),
                h('button', {
                  type: 'button',
                  className: 'sd-button sd-outline',
                  title: t('history.exportHint'),
                  disabled: selected.size === 0 || exporting,
                  onClick: () => { void exportSelected() },
                }, exporting ? t('history.exporting') : t('history.exportSelected', { n: selected.size })),
                h('button', {
                  type: 'button',
                  className: 'sd-button sd-outline sd-delete',
                  disabled: selected.size === 0,
                  onClick: startBatchDelete,
                }, t('history.deleteSelected', { n: selected.size })),
              ),
              rows.length === 0
                ? h('div', { className: 'sd-empty' }, t('history.empty'))
                : rows.map(row => h('label', { key: row.id, className: 'sd-row' },
                  h('input', {
                    type: 'checkbox',
                    className: 'sd-checkbox',
                    checked: selected.has(row.id),
                    onChange: () => toggleRow(row.id),
                  }),
                  h('span', { className: 'sd-row-main' },
                    h('span', { className: 'sd-row-title' }, row.displayTitle || t('untitled')),
                    h('span', { className: 'sd-row-meta' }, rowMeta(row)),
                  ),
                )),
            ),
          ),
        )
      }
    }

    return {
      inject: ['slots', 'contextMenus', 'sessions', 'workspaces', 'shortcuts', 'locale', 'connection', 'layout', 'uiWorkspace'],
      apply(ctx) {
        const store = createStore()
        const t = () => ctx.locale.bind(NS)
        const resetDialog = () => {
          store.set({ kind: null, targets: [], busy: false, error: null, progress: null, result: null })
        }

        ctx.effect(
          () => ctx.locale.register(NS, { zh: ZH, en: EN }),
          'session-delete: dictionaries',
        )

        function currentMainRow() {
          const rows = Object.values(ctx.sessions.list.getSnapshot().byId)
          return rows.find(row => row && (row.retainedBy?.mainView ?? 0) > 0)
        }

        function deletableRow(sessionId) {
          const row = ctx.sessions.list.getSnapshot().byId[sessionId]
          if (!row || row.blank) return null
          if (row.origin === 'subagent' || row.origin === 'side') return null
          return row
        }

        function openDelete(sessionId, title, trigger) {
          const row = deletableRow(sessionId)
          if (!row) return
          store.set({
            kind: 'single',
            targets: [{
              sessionId,
              title: title
                || (typeof row.displayTitle === 'string' ? row.displayTitle : '')
                || (typeof row.title === 'string' ? row.title : ''),
              trigger: typeof trigger === 'string' ? trigger : 'menu',
            }],
            busy: false,
            error: null,
            progress: null,
            result: null,
          })
        }

        function openBatchDelete(targets) {
          if (!Array.isArray(targets) || targets.length === 0) return
          store.set({
            kind: 'batch',
            targets: targets.map(target => ({
              sessionId: target.sessionId,
              title: typeof target.title === 'string' ? target.title : '',
              trigger: 'batch',
            })),
            busy: false,
            error: null,
            progress: null,
            result: null,
          })
        }

        function deleteMenuItem(row, trigger) {
          return {
            id: 'delete',
            label: t()('menu.delete'),
            icon: { key: ICON_KEY },
            danger: true,
            separatorBefore: true,
            afterContent: true,
            commandId: SHORTCUT_ID,
            run: () => { openDelete(row.id, row.displayTitle, trigger) },
          }
        }

        function errorText(code) {
          switch (code) {
            case 'session-scheduled': return t()('error.scheduled')
            case 'session-not-found': return t()('error.notFound')
            case 'session-empty': return t()('error.empty')
            case 'session-unsupported': return t()('error.unsupported')
            case 'session-live': return t()('error.live')
            case 'archive-failed': return t()('error.archiveFailed')
            default: return t()('error.failed')
          }
        }

        async function deleteViaHost(sessionId, trigger) {
          let response
          const controller = new AbortController()
          const timeout = window.setTimeout(() => controller.abort(), 30000)
          try {
            response = await ctx.connection.rpc.call('/api', RPC_ENDPOINT, {
              args: { sessionId, trigger: trigger || 'unknown' },
            }, controller.signal)
          } catch (error) {
            console.warn('[session-delete] request failed:', error)
            return { ok: false, code: 'delete-failed' }
          } finally {
            window.clearTimeout(timeout)
          }
          if (!response || response.ok !== true) {
            console.warn('[session-delete] rpc failed:', response && response.error)
            return { ok: false, code: 'delete-failed' }
          }
          const value = response.value
          if (!value || typeof value !== 'object') {
            console.warn('[session-delete] unexpected response:', value)
            return { ok: false, code: 'delete-failed' }
          }
          return value
        }

        async function runBatch(targets, previous = null) {
          if (!Array.isArray(targets) || targets.length === 0) return
          const state = store.get()
          if (state.busy) return
          const mainId = currentMainRow()?.id
          store.set({
            kind: 'batch',
            targets,
            busy: true,
            error: null,
            progress: { done: 0, total: targets.length },
            result: null,
          })
          let deleted = 0
          let pending = 0
          let mainRemoved = false
          const failures = []
          for (let index = 0; index < targets.length; index += 1) {
            const target = targets[index]
            const result = await deleteViaHost(target.sessionId, 'batch')
            if (result.ok === true) {
              if (result.mode === 'deleted') {
                deleted += 1
                if (target.sessionId === mainId) mainRemoved = true
              } else if (result.mode === 'pending') {
                pending += 1
                if (target.sessionId === mainId) mainRemoved = true
              } else {
                failures.push({
                  sessionId: target.sessionId,
                  title: target.title,
                  error: t()('error.failed'),
                })
              }
            } else {
              failures.push({
                sessionId: target.sessionId,
                title: target.title,
                error: errorText(result.code),
              })
            }
            store.set({ progress: { done: index + 1, total: targets.length } })
          }
          let cleanupError = null
          try {
            if (mainRemoved) {
              const ui = ctx.get('uiWorkspace')
              if (ui && typeof ui.startSession === 'function') ui.startSession()
            }
            if (deleted > 0 || pending > 0) await ctx.sessions.refresh()
          } catch (error) {
            console.warn('[session-delete] batch cleanup failed:', error)
            cleanupError = t()('error.cleanup')
          }
          store.set({
            busy: false,
            progress: null,
            error: cleanupError,
            result: {
              deleted: (previous?.deleted ?? 0) + deleted,
              pending: (previous?.pending ?? 0) + pending,
              failures,
            },
            targets: failures.map(failure => ({
              sessionId: failure.sessionId,
              title: failure.title,
              trigger: 'batch',
            })),
          })
        }

        function retryFailed() {
          const state = store.get()
          if (state.busy || state.result === null || state.result.failures.length === 0) return
          const targets = state.result.failures.map(failure => ({
            sessionId: failure.sessionId,
            title: failure.title,
            trigger: 'batch',
          }))
          void runBatch(targets, state.result)
        }

        async function confirmDelete() {
          const state = store.get()
          if (state.kind === null || state.busy) return
          if (state.kind === 'batch') {
            await runBatch(state.targets)
            return
          }
          const target = state.targets[0]
          if (!target) return
          const wasMain = currentMainRow()?.id === target.sessionId
          store.set({ busy: true, error: null })
          const result = await deleteViaHost(target.sessionId, target.trigger)
          if (result.ok !== true) {
            store.set({ busy: false, error: errorText(result.code) })
            return
          }
          const mode = result.mode === 'deleted' ? 'deleted' : result.mode === 'pending' ? 'pending' : null
          if (mode === null) {
            store.set({ busy: false, error: t()('error.failed') })
            return
          }
          try {
            if (wasMain) {
              const ui = ctx.get('uiWorkspace')
              if (ui && typeof ui.startSession === 'function') ui.startSession()
            }
            if (mode === 'deleted') await ctx.sessions.refresh()
          } catch (error) {
            console.warn('[session-delete] sidebar cleanup failed:', error)
            store.set({ busy: false, error: t()('error.cleanup') })
            return
          }
          resetDialog()
          try {
            ctx.contextMenus.notify(t()(mode === 'pending' ? 'toast.pending' : 'toast.deleted'), true)
          } catch (error) {
            void error
          }
        }

        const Dialog = createDialog(ctx, store, confirmDelete, retryFailed)
        const HistoryPage = createHistoryPage(ctx, openBatchDelete)

        ctx.slots.inject('contextMenu.icon', () => ctx.slots.register({
          name: 'contextMenu.icon',
          key: ICON_KEY,
        }, TrashGlyph))

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'sessionDelete.dialog',
          order: 80,
        }, Dialog))

        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: PANEL_ID,
          locale: NS,
        }, HistoryPage))

        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: 20,
          locale: NS,
          label: () => t()('panel.history'),
        }, HistoryPanelIcon))

        ctx.effect(() => ctx.contextMenus.register({
          id: 'session.delete.history',
          target: 'workspace',
          order: 200,
          observe: () => [ctx.locale],
          resolve: () => [{
            id: 'history',
            label: t()('menu.history'),
            icon: { key: ICON_KEY },
            run: () => { ctx.layout.selectPanel(PANEL_ID) },
          }],
        }), 'session-delete: workspace history entry')

        ctx.effect(() => ctx.contextMenus.register({
          id: SHORTCUT_ID,
          target: 'session',
          order: 650,
          observe: () => [ctx.locale, ctx.sessions.list],
          resolve: (target) => {
            const row = deletableRow(target.sessionId)
            if (!row) return []
            return [deleteMenuItem(row, 'menu')]
          },
        }), 'session-delete: context menu')

        ctx.effect(() => ctx.contextMenus.register({
          id: 'session.delete.header',
          target: 'sessionHeader',
          order: 650,
          observe: () => [ctx.locale, ctx.sessions.list],
          resolve: (target) => {
            const row = deletableRow(target.sessionId)
            if (!row) return []
            return [deleteMenuItem(row, 'header')]
          },
        }), 'session-delete: session header menu')

        ctx.effect(() => {
          try {
            return ctx.shortcuts.register({
              id: SHORTCUT_ID,
              label: () => t()('shortcut.label'),
              aliases: ['delete session', 'delete chat', 'remove conversation'],
              defaults: {
                'desktop:macos': { code: 'KeyD', modifiers: ['primary'] },
                'desktop:windows': { code: 'KeyD', modifiers: ['primary'] },
                'desktop:linux': { code: 'KeyD', modifiers: ['primary'] },
              },
              regions: ['page'],
              modals: [],
              resolve: (context) => {
                if (context.region !== 'page') return { status: 'pass' }
                if (context.modal !== null) return { status: 'blocked', reason: t()('shortcut.closeDialog') }
                if (ctx.layout.panelInfo.getSnapshot().activePanelId !== null) {
                  return { status: 'blocked', reason: t()('shortcut.closePanel') }
                }
                const row = currentMainRow()
                if (!row) return { status: 'blocked', reason: t()('shortcut.noSession') }
                if (row.origin === 'subagent' || row.origin === 'side') {
                  return { status: 'blocked', reason: t()('shortcut.subagent') }
                }
                if (row.blank) return { status: 'blocked', reason: t()('shortcut.empty') }
                return {
                  status: 'handled',
                  run: () => {
                    openDelete(
                      row.sessionId,
                      typeof row.displayTitle === 'string' ? row.displayTitle : '',
                      'shortcut',
                    )
                  },
                }
              },
            })
          } catch (error) {
            console.warn('[session-delete] shortcut registration failed:', error)
            return () => {}
          }
        }, 'session-delete: shortcut')

        function alignArchiveShortcut() {
          const runtime = ctx.shortcuts.runtime
          const platform = ctx.shortcuts.platform
          if (runtime !== 'desktop' || (platform !== 'windows' && platform !== 'macos')) return undefined
          const profile = `${runtime}:${platform}`
          const primary = platform === 'macos' ? 'meta' : 'control'
          let disposed = false
          let busy = false
          let retries = 0
          let retryTimer = null
          let unsubscribeConfig = null
          let unsubscribeCatalog = null
          const stop = () => {
            if (retryTimer !== null) {
              window.clearTimeout(retryTimer)
              retryTimer = null
            }
            if (unsubscribeConfig !== null) {
              unsubscribeConfig()
              unsubscribeConfig = null
            }
            if (unsubscribeCatalog !== null) {
              unsubscribeCatalog()
              unsubscribeCatalog = null
            }
          }
          const retry = () => {
            if (disposed || retries >= 5 || retryTimer !== null) return
            retries += 1
            retryTimer = window.setTimeout(() => {
              retryTimer = null
              void check()
            }, 50)
          }
          const check = async () => {
            if (disposed || busy) return
            const snapshot = ctx.shortcuts.config.getSnapshot()
            if (snapshot.status !== 'ready') return
            const profiles = snapshot.document.profiles || {}
            const overrides = profiles[profile] || {}
            if (Object.prototype.hasOwnProperty.call(overrides, 'session.archive')) {
              stop()
              return
            }
            const entry = ctx.shortcuts.catalog.getSnapshot().find(row => row.id === 'session.archive')
            if (!entry) return
            if (entry.binding
              && entry.binding.code === 'KeyH'
              && entry.binding.modifiers.length === 2
              && entry.binding.modifiers.includes('shift')
              && entry.binding.modifiers.includes(primary)) {
              stop()
              return
            }
            busy = true
            try {
              const result = await ctx.shortcuts.edit({
                type: 'set',
                id: 'session.archive',
                binding: { code: 'KeyH', modifiers: ['primary', 'shift'] },
              }, snapshot.revision)
              if (result.status === 'saved') {
                stop()
              } else if (result.status === 'stale' || result.status === 'not-ready') {
                retry()
              } else {
                console.warn('[session-delete] could not align the archive shortcut:', result.status, result.issue, result.conflicts)
                stop()
              }
            } catch (error) {
              console.warn('[session-delete] could not align the archive shortcut:', error)
              stop()
            } finally {
              busy = false
            }
          }
          unsubscribeConfig = ctx.shortcuts.config.subscribe(() => { void check() })
          unsubscribeCatalog = ctx.shortcuts.catalog.subscribe(() => { void check() })
          void check()
          return () => {
            disposed = true
            stop()
          }
        }

        ctx.effect(() => alignArchiveShortcut(), 'session-delete: align archive shortcut')
      },
    }
  },
})
