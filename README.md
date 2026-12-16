# Delete sessions

English | [中文](README.zh.md)

A [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH) plugin that lets you permanently delete stored sessions:

- **Delete session** in the sidebar session context menu and the session header's **More** menu.
- **Ctrl+D** (⌘D on macOS) for the current session in Desktop.
- A **History management** page for selecting, batch-deleting, and exporting sessions as ZIP backups.

No configuration, API key, or build step is required.

## Requirements

- DeepSeek Harness matching the plugin's `engines.dsh` range (`^0.3.0-rc.2`), such as DSH 0.3.0-rc.2.
- A Desktop or Web profile. This is a UI plugin and does not add tools to headless or CLI-only profiles.
- The default JSONL session persistence backend. Other backends are not supported.
- Network access to GitHub when installing from the repository; a local-directory install needs no network.

## Install

### Install from GitHub

1. Open DSH and select **Plugins** in the sidebar.
2. Select **Add plugin**.
3. Paste the repository address `https://github.com/zhangyl2623632/session-delete` and select **Install**.
4. Wait for the installation to finish. DSH adds the bundle to the profile and enables it. If DSH says a restart is required, restart DSH.
5. In **Plugins** → **Installed plugins**, check that **Delete sessions** is listed and its switch is on.

The plugin contains only JavaScript and static files, so it has no build step and no npm dependencies to install.

### Install from a downloaded folder

1. On GitHub, select **Code** → **Download ZIP** (or clone the repository).
2. Extract the ZIP. Use the folder that directly contains `package.json` (for example `C:\Users\you\Downloads\session-delete-main`).
3. In DSH, open **Plugins** → **Add plugin**, enter the absolute path of that folder, and select **Install**.
4. Keep that folder where it is: a local-directory install links to it instead of copying it.

### Check that it works

After enabling the plugin, the session context menu and the session header's **More** menu show **Delete session**, and the sidebar's panel list shows **History management**. If they do not appear, refresh the page or restart DSH, then confirm the bundle and its plugin row are both switched on in **Plugins**.

## Usage

### Delete one session

- **Sidebar:** open the session's context menu and choose **Delete session**.
- **Session header:** open the session, open the **More** menu, and choose **Delete session**.
- **Shortcut (Desktop):** with a session selected and focus outside an input box, press **Ctrl+D** (Windows/Linux) or **⌘D** (macOS).

The confirmation dialog names the session and explains that the deletion is permanent. Select **Delete** to continue. A toast reports the result:

- **Session deleted**: the log has been removed.
- **Session archived; its log will be permanently deleted on the next DSH start**: see [Live sessions](#live-sessions).

If you delete the session currently shown in the main view, the view switches to a new session.

The Desktop shortcut is ignored when:

- focus is inside an input, text field, or editor;
- no session is selected;
- a dialog or sidebar panel is open;
- the selected session is a nested (subagent) session;
- the session has no saved history.

### Delete or back up sessions in bulk

Open **History management** from the sidebar's panel list, or choose **Manage history…** from a workspace's menu.

1. The page lists non-blank, non-archived regular sessions.
2. Select the sessions you want, or select **Select all**.
3. Choose **Delete selected (n)** and confirm once. The dialog shows per-session progress and a final summary (deleted, archived for cleanup, failed). Failed sessions are listed and can be retried with **Retry failed**.
4. Choose **Export backups (n)** to download a ZIP backup for each selected session through DSH's built-in `dsh-session-log-export` route. The browser may ask whether to allow multiple downloads.

Backups are not stored by this plugin: each one is a normal browser download, so choose where to save it. Archived sessions are not listed on this page; restore them from the sidebar's **Archived** filter first.

**Deletion cannot be undone inside DSH.** Export backups first if you may need the session content later.

### Live sessions

DSH handles a session that still has a live Agent or Session object as follows:

1. The plugin archives the session on the Host and stops its running work.
2. The session is added to `$DSH_HOME/session-delete-pending.json`.
3. On the next DSH start, the plugin removes the session's log directory and removes the entry from the pending file.

Unarchiving the session before that start does not cancel the queued removal. Sessions that are still live, or that are targeted by an active or paused scheduled task, stay in the pending file until a later start can remove them.

## What is deleted and what is kept

The plugin deletes only the session's JSONL log directory. Everything else is kept:

- attachments;
- subagent child logs;
- spill files;
- projection-cache rows;
- workspace order, pin, and archive records;
- files in the working directory.

A session referenced by an active or paused scheduled task is refused; remove or retarget those tasks first. In a batch this appears as a per-session failure and can be retried.

Only the mounted JSONL persistence backend is supported. If the session has no removable JSONL log, the plugin refuses the deletion.

## Shortcut and archive shortcut

- **Ctrl+D / ⌘D**: registered by this plugin in Desktop only. The Web runtime leaves single-modifier browser shortcuts such as Ctrl+D to the browser, so the browser build offers the menu action but no default key binding.
- **Archive session shortcut**: on Desktop Windows and macOS, if you have not customized DSH's built-in Archive session shortcut, the plugin aligns it to **Ctrl+Shift+H** (⌘⇧H) through the normal shortcut preference store. Web and Linux are not changed, and a shortcut you already customized is left alone.

## Files and logs

The plugin writes to DSH's local data directory, not the current workspace:

| File | Purpose |
| --- | --- |
| `$DSH_HOME/session-delete-pending.json` | Sessions archived and queued for permanent removal on the next DSH start. |
| `$DSH_HOME/session-delete.log` | Audit log: one JSON object per line with the time, session id, trigger (`menu`, `header`, `shortcut`, `batch`, or `startup`), outcome, mode, and error code. Message content is not logged. |

`$DSH_HOME` defaults to `%USERPROFILE%\.dsh` on Windows and `~/.dsh` on macOS/Linux.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| No **Delete session** menu item | In **Plugins**, confirm **Delete sessions** is installed and switched on, then refresh the page or restart DSH. |
| Ctrl+D does nothing | Desktop only. Click outside an input box, close open dialogs and panels, select a regular (not subagent) session, and make sure it has saved history. On Web, use the menu. |
| "This session has no saved history to delete" | Empty or unsaved sessions and nested sessions have no removable log. |
| A session is refused | It is targeted by an active or paused scheduled task. Remove or retarget the task first. |
| "Could not stop and archive the active session" | Nothing was deleted. Try again after the session finishes or can be archived. |
| An archived session is missing from History management | Restore it from the sidebar's **Archived** filter first. |
| Plugin install reports an incompatible version | This plugin supports DSH versions matching `^0.3.0-rc.2`. Update DSH to a compatible version. |

## Uninstall

In **Plugins** → **Installed plugins**, open **Delete sessions**. Switch it off to disable the menus, shortcut, and history page, or use **Uninstall** to remove the bundle. If sessions are still listed in `$DSH_HOME/session-delete-pending.json`, they stay archived and are not deleted while the plugin is disabled or uninstalled; re-enable the plugin and restart DSH to process them. The audit log is not removed by uninstalling.

## How it works

DSH has no public session-deletion seam, so this plugin performs the removal itself. It uses the mounted `sessionPersistence` service to locate a stored session and deletes that session's JSONL log directory directly. No deleted log is retained by the plugin. A session with a live Agent or live Session object is archived first (stopping its running work), and its directory is deleted on the next DSH start.

The plugin writes outside the workspace through DSH's own Host services and local data directories. It is intended for the Desktop/Web profile.
