# Delete sessions

Adds **Delete session** to the sidebar Session context menu and the Session header's More menu, and binds **Ctrl+D** (⌘D on macOS) to the current Session in Desktop when focus is not inside an input. It also adds a **History management** page for batch deletion and ZIP backups. Deletion is permanent; the plugin keeps no recycle copy.

DSH has no public session-deletion seam, so this local plugin performs the removal itself. It uses the mounted `sessionPersistence` service to locate a stored Session and deletes that Session's JSONL log directory directly. No deleted log is retained by the plugin. A Session with a live Agent or live Session object is archived first (stopping its running work), and its directory is deleted on the next DSH start.

## History management and batch delete

Open **History management** from the sidebar panel list, or choose **Manage history…** from a Workspace's menu. The page lists non-blank, non-archived regular Sessions. Select rows (or Select all), then **Delete selected**. The shared dialog confirms once, shows per-Session progress, lists partial failures with a **Retry failed** action, and reports counts for deleted Sessions and Sessions archived for next-start deletion. **Export backups** uses the built-in `dsh-session-log-export` ZIP route for each selected Session; the browser may ask to allow multiple downloads. Archived Sessions are not listed; unarchive them from the sidebar's archived filter first.

## Behaviour and limits

- The confirmation dialog states the cleanup and preservation boundary, that the removal is permanent and cannot be undone or recovered in the app, and that a live Session's running work is stopped.
- Only the Session's JSONL log is deleted. Attachments, subagent child logs, spill files, projection-cache rows, workspace order, pin and archive records, and files in the working directory are kept.
- A Session with a live Agent or live Session object is **archived on the Host first** and queued for permanent removal on the next DSH start. The queue is `$DSH_HOME/session-delete-pending.json`. Unarchiving the Session before that start does not cancel the removal.
- Deleting the Session shown in the main view moves the main view to a new Session.
- A Session referenced by an active or paused scheduled task is refused; remove those tasks first. In a batch, this becomes a per-Session failure and can be retried.
- Only the mounted JSONL persistence backend is supported.
- The Web runtime leaves single-modifier browser shortcuts such as Ctrl+D to the browser, so the browser build offers the menu action without a default key binding.
- Each single or batch deletion appends a JSON line to `$DSH_HOME/session-delete.log` with the time, Session id, trigger (`menu`, `header`, `shortcut`, `batch`, or `startup`), outcome and code. No message content is logged.
- On Desktop Windows and macOS, if the user has not already customized DSH's built-in Archive session shortcut, the plugin aligns that shortcut to Ctrl+Shift+H (⌘⇧H) through the normal shortcut preference store. Web and Linux are not changed.
- This plugin writes outside the workspace through DSH's own Host services and local data directories. It is intended for the Desktop/Web profile.
