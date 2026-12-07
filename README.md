# Custom Firefox Fork

This repository is a personal fork of [Mozilla Firefox](https://firefox.com/), currently based on `FIREFOX_162_0b3_RELEASE`. Customizations and features in this fork are organized and maintained as independent [GitButler](https://gitbutler.com/) virtual branches merged into a single workspace.

For upstream Firefox documentation and contribution links, see [README.old.md](./README.old.md).

## Applied Feature Branches

### `feature/keep-history`

Adds the `places.history.expiration.keep_forever` preference in `about:config`. When set to `true`, Firefox disables automatic history expiration so old or over-limit browsing history visits are never pruned automatically.

### `feature/pip-no-active`

Prevents Picture-in-Picture (PiP) windows on Windows from activating, stealing window focus when opened or clicked, or appearing in the Windows taskbar (including after `explorer.exe` restarts). You can click PiP playback controls directly while keeping keyboard focus in your active application.

### `feature/pip-meida-focus`

Adds manual media focus controls and visual borders to Picture-in-Picture windows so you can choose which video responds to hardware or OS media keys:

- **Right-click Play/Pause:** Claims media focus for that PiP video (indicated by a 1px white dashed border around the video).
- **Middle-click Play/Pause:** Toggles whether that video is allowed to receive media focus at all (indicated by a 1px solid red border when media focus is disabled).

### `fork/cycle-active-media`

On Windows, the Previous Track button in System Media Transport Controls (SMTC) cycles which active controller receives media keys instead of changing tracks. This does not switch tabs or change playback. The cycle stays among eligible Picture-in-Picture controllers when available, otherwise among fullscreen controllers, then ordinary media controllers.

### `feature/inactive-media-indicator`

Visually distinguishes muted tabs that are actively silencing media from muted tabs where nothing is playing. When a tab is muted and has no active media playing, its mute icon/button is outlined with a dashed border to show that muting currently has no audible effect.

### `feature/pip-customized`

Customizes the Picture-in-Picture player layout, mouse interactions, and compact-window behavior:

- **Pop-up vertical volume slider:** Replaces the inline volume bar with a vertical slider that appears on hover above the audio button, staying accessible at narrow window widths and shrinking in short windows (`<= 180px` high). Positions the audio tooltip to the left so it does not overlap the slider.
- **Right-click "Back to tab" to switch tabs:** Focuses the source browser tab without closing the PiP window.
- **Right-click audio button for tab mute:** Toggles mute directly on the source browser tab and outlines the PiP audio button with a white dashed border while the tab is muted.
- **Read-only timeline progress bar:** Disables mouse and keyboard scrubbing on the timeline bar so it acts purely as a progress indicator and remains visible in compact PiP windows.
- **Compact-friendly timestamp:** Keeps playback time visible below `440px` wide; at `<= 300px` wide, hides total duration while keeping the current time visible.
- **Small-window controls and subtitles:** Keeps subtitles visible below `320px` wide and preserves caption and playback-speed buttons in short windows (`<= 325px` high).
- **Non-intrusive launch:** Skips focusing the PiP window on startup so launching PiP does not steal focus from your active window.

### `feature/open-new-tab-by-default`

Improves bookmark opening behavior when `browser.tabs.loadBookmarksInTabs` is enabled: normal clicks open bookmarks in a new foreground tab, while middle-clicks or `Ctrl`/`Cmd`-clicks open them in an unfocused background tab instead of switching focus to the new tab.

### `feature/individual-history`

Adds a **View > Show Individual Visits** toggle in the Library window (`Ctrl+Shift+H`) when browsing History. Enabling it switches from the default URL-grouped list to a flat chronological list showing every individual visit with its own timestamp, automatically revealing the visit date column.

### `feature/open-chat-in-tab`

Adds an **Open chat in new tab** button to the AI chatbot sidebar header, allowing you to open the current AI chat session in a full browser tab with one click.

### `feature/tab-volume`

Adds per-tab volume control and audio boosting. Right-clicking a tab's audio/mute button opens a volume slider popup ranging from `0%` to `900%`, letting you lower or amplify audio levels for individual tabs independently.

### `feature/top-level-container-menu`

Replaces nested "Open in New Container Tab" and "Reopen in Container" submenus with direct top-level container items across link, tab, address bar, bookmarks, history, and synced tabs context menus for one-click container opening (including a default no-container option when reopening from an existing container). Also adds container options to the settings menu of Firefox's built-in alert notifications (`alerts.useSystemBackend` set to `false`) so clicking a notification menu item can open the site in a specific container.

### `fork/fullscreen-notification`

Adds the `alerts.suppressWhenFullscreen` preference in `about:config` on Windows (default `true`). When set to `false`, Firefox's built-in alert notifications (`alerts.useSystemBackend` set to `false`) are not suppressed while another application or game is running in fullscreen.
