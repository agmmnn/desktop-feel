# Rules

Index of every rule. The fix and its reason live in the owning skill; this file is what review and audit skills scan with.

- **Detect** — a pattern to search for, or the absence to check. A match is a lead, not a verdict: read the code around it.
- **Verify** — where the fix can be confirmed. `code` means from source; `macOS` / `Windows` / `Linux` means only in the running app on that OS.
- IDs are stable. Never renumber; retire a rule by marking it *retired*.

Last checked against Tauri 2.x docs: 2026-11.

## DN — desktop-native

| ID | Rule | Detect | Verify |
| --- | --- | --- | --- |
| DN-01 | No hand cursor on in-app controls | `cursor: pointer`, `cursor-pointer` on buttons, rows, tabs | code |
| DN-02 | No I-beam over labels and chrome text | no global `cursor: default` on the app shell | code |
| DN-03 | Chrome is not selectable | drag-select across sidebar/toolbar highlights it; no `user-select: none` on chrome | code |
| DN-04 | Content stays selectable | blanket `user-select: none` with no opt-in for errors, IDs, logs, table cells | code |
| DN-05 | No drag ghost on images and icons | `<img>` / `<svg>` without `draggable="false"` or `-webkit-user-drag: none` | code |
| DN-06 | No browser context menu in production | no `contextmenu` handler; or a handler that blocks inputs too | code + each OS |
| DN-07 | Page zoom is off or deliberate | `zoomHotkeysEnabled: true` without zoom UI | code |
| DN-08 | No browser reload/print/find keys in production | no keydown guard for ⌘R/F5/⌘P; Windows `browserAcceleratorKeys` unset | Windows, macOS |
| DN-09 | The window never rubber-bands as a whole | page-level scroll; no `overscroll-behavior` on the root | macOS |
| DN-10 | Content panels may bounce, chrome may not | inner scrollers with `overscroll-behavior: none` everywhere | macOS |
| DN-11 | One scroll owner per region | nested `overflow: auto` on root + page; `100vh` inside a scroller | code |
| DN-12 | Focus ring only for keyboard focus | `:focus { outline }` instead of `:focus-visible`; `outline: none` with no replacement | code |
| DN-13 | No white flash on launch | window `visible` default true; no `backgroundColor` matching the theme | each OS |
| DN-14 | External links open in the system browser | `<a href="http…">` with no navigation guard | code + each OS |
| DN-15 | No spellcheck/autocorrect in code-like fields | inputs for paths, commands, IDs without `spellcheck={false}` | code |
| DN-16 | No browser autofill on app fields | inputs without `autoComplete="off"`; Windows without `generalAutofillEnabled: false` | Windows |
| DN-17 | Native controls follow the theme | no `color-scheme` on `html` / dark class | code |
| DN-18 | Inactive window looks inactive | no focus listener; selection/accent unchanged when unfocused | each OS |
| DN-19 | In-app navigation doesn't look like web links | underlined `<a>` for in-app routes; link hover underline in chrome | code |
| DN-20 | No link previews on force-click | macOS window without `allowLinkPreview: false` | macOS |
| DN-21 | Fluent scrollbars on Windows 11 | no `scrollBarStyle: "fluentOverlay"`; heavy `::-webkit-scrollbar` restyling instead | Windows 11 |
| DN-22 | No browser dialogs | `alert(`, `confirm(`, `prompt(` | code |

## WC — window-chrome

| ID | Rule | Detect | Verify |
| --- | --- | --- | --- |
| WC-01 | Title bar strategy is chosen per OS | `decorations: false` applied to every platform | code |
| WC-02 | A frameless window can be dragged | `decorations: false` / `Overlay` with no `data-tauri-drag-region` or `startDragging`; missing `core:window:allow-start-dragging` | each OS |
| WC-03 | Controls inside a drag region still work | buttons/inputs nested in a drag region element without opting out | each OS |
| WC-04 | Traffic lights align with the toolbar | `Overlay` with no `trafficLightPosition` and no left padding for the buttons | macOS |
| WC-05 | No empty traffic-light gutter in fullscreen | fixed left padding regardless of fullscreen state | macOS |
| WC-06 | Custom Windows caption buttons keep Snap Layouts or the loss is deliberate | HTML min/max/close buttons on Windows, no snap-layout plugin | Windows 11 |
| WC-07 | Overlay windows can't be dragged while unfocused — known Tauri limitation | `titleBarStyle: "Overlay"` | macOS |
| WC-08 | Materials come from the OS, not CSS | large `backdrop-filter: blur()` on window background / sidebar | each OS |
| WC-09 | Transparent windows are actually transparent | `transparent: true` with opaque `html` or `body`; macOS without `macOSPrivateApi` | macOS, Windows |
| WC-10 | Window has a minimum size that fits the layout | no `minWidth` / `minHeight` | code |
| WC-11 | Window size and position are remembered | no window-state plugin or equivalent | each OS |
| WC-12 | Native title bar follows the app theme | in-app theme toggle without `setTheme` on the window | each OS |
| WC-13 | First click on an inactive window is a decision | `acceptFirstMouse` unset on a tool-palette style window | macOS |
| WC-14 | Double-click on a custom title bar maximizes/zooms | custom title bar without double-click handling | each OS |
| WC-15 | Frameless Windows windows keep shadow and corners | `decorations: false` with `shadow: false` | Windows |

## DD — desktop-density

| ID | Rule | Detect | Verify |
| --- | --- | --- | --- |
| DD-01 | Controls are desktop height | `h-9`, `h-10`, `py-2` buttons and inputs everywhere | code |
| DD-02 | System font unless branding requires otherwise | web font as the only `font-family` | code |
| DD-03 | Body text at desktop size | `text-base` / 16px body, `text-sm` as the smallest UI text | code |
| DD-04 | Lists show selection, not just hover | rows with `hover:` background and no selected state | code |
| DD-05 | Changing numbers don't jitter | counters, timers, tables without `tabular-nums` | code |
| DD-06 | Mobile rules don't leak into desktop | 16px input rule, 44px touch targets, `touch-action` on desktop-only UI | code |
| DD-07 | Panels and separators over floating cards | page built from `rounded-xl shadow` cards | code |

## DK — desktop-keyboard

| ID | Rule | Detect | Verify |
| --- | --- | --- | --- |
| DK-01 | Use the platform modifier, not both | `metaKey \|\| ctrlKey` for the same shortcut | code |
| DK-02 | Shortcut labels match the platform | hard-coded `Ctrl+` or `⌘` in UI strings | code |
| DK-03 | Escape closes, Enter confirms the default | dialogs/popovers without Escape; forms without a default button | code |
| DK-04 | Standard shortcuts exist | no ⌘, / ⌘W / ⌘N / ⌘Q (macOS) or Ctrl equivalents | code |
| DK-05 | Lists are keyboard navigable | custom lists without arrow keys, Home/End, roving tabindex | code |
| DK-06 | Shortcuts don't fire while typing | global keydown without an editable-target check | code |
| DK-07 | Global shortcuts don't collide | global-shortcut registrations overlapping menu accelerators or OS shortcuts | each OS |

## NM — native-menus

| ID | Rule | Detect | Verify |
| --- | --- | --- | --- |
| NM-01 | A custom app menu keeps the Edit menu | custom menu without Cut/Copy/Paste/Select All predefined items | macOS |
| NM-02 | The app menu has About, Settings, Hide, Quit | macOS app menu missing standard items | macOS |
| NM-03 | Native vs web context menu is a deliberate choice | mixed: native in some places, web in others, for the same kind of target | each OS |
| NM-04 | Destructive menu items come last, separated | Delete/Remove in the middle of a menu | code |
| NM-05 | Accelerators shown in menus match the handlers | accelerator in menu and a separate keydown handler with a different key | code |
| NM-06 | macOS tray icon is a template image | colored tray icon on macOS | macOS |

## DI — desktop-integration

| ID | Rule | Detect | Verify |
| --- | --- | --- | --- |
| DI-01 | Second launch focuses the running window | no `single-instance` plugin | each OS |
| DI-02 | Deep links and opened files reach the running instance | `deep-link` without the single-instance `deep-link` feature; `fileAssociations` with no argument handling | Windows, Linux |
| DI-03 | Unsaved changes survive close and quit | dirty state with no `onCloseRequested`; predefined Quit item in an app with unsaved state | each OS |
| DI-04 | Pending items on the dock/taskbar badge | unread/pending counts only rendered in the UI | each OS |
| DI-05 | Long work shows on the taskbar/dock | long exports/syncs with no `setProgressBar` | Windows, macOS |
| DI-06 | Files can be dragged out | file lists with HTML `draggable` only, no native drag | each OS |
| DI-07 | Native notifications in the background only | `requestPermission` at startup; `sendNotification` without a focus check | each OS |
| DI-08 | Document windows show the document | document app with a static window title | each OS |
| DI-09 | Launch at login is opt-in | autostart `enable()` outside a settings toggle | each OS |
| DI-10 | Updates wait for the user | `install()` / `relaunch()` without user action; modal update prompt | each OS |

## PC — platform-conventions

| ID | Rule | Detect | Verify |
| --- | --- | --- | --- |
| PC-01 | Dialog button order follows the OS | one hard-coded order for all platforms | code |
| PC-02 | Settings live where the OS puts them | no ⌘, on macOS; "Preferences" naming on current macOS | code |
| PC-03 | Closing the last window follows the OS | app quits on macOS window close for a multi-document app, or keeps running on Windows | each OS |
| PC-04 | Font stack covers each OS | stack without `system-ui` / Segoe UI Variable / Linux fallbacks | code |
| PC-05 | Modifier symbols per OS | `⌘⌥⇧` shown on Windows/Linux, or `Ctrl+Alt` on macOS | code |
| PC-06 | Window controls sit on the OS side | custom caption buttons on the left on Windows, or right on macOS | code |

## WQ — webview-quirks

| ID | Rule | Detect | Verify |
| --- | --- | --- | --- |
| WQ-01 | Tested in every engine, not just Chrome | no test plan for WKWebView / WebKitGTK | each OS |
| WQ-02 | Blur and filters are cheap on Linux | `filter: blur`, `backdrop-filter`, filter animations | Linux |
| WQ-03 | Linux rendering issues have a documented workaround | blank window or crash on Linux with DMABUF | Linux |
| WQ-04 | HTML5 drag and drop works on Windows | HTML5 DnD in UI with `dragDropEnabled` left on | Windows |
| WQ-05 | Background work survives hidden windows | timers/animations that must run while hidden; reliance on `backgroundThrottling` (macOS only) | each OS |
| WQ-06 | Newer web APIs are feature-detected | APIs Safari ships late, used without `@supports` / `in` checks | macOS |
| WQ-07 | No browser globals at module scope | `window`, `document`, `@tauri-apps/api` imported/used at module top level in SSG frameworks | code |
| WQ-08 | No server features in a static bundle | SSR, API routes, `next/image` optimization, ISR | code |
| WQ-09 | Dev server port is fixed | dev server without `strictPort` matching `devUrl` | code |
| WQ-10 | Dev watcher ignores the Rust build | Vite/Astro watcher not ignoring `src-tauri/target` | code |
| WQ-11 | Window state comes from the shell, not web guesses | `document.hasFocus()`, `screen.*`, `devicePixelRatio` used for window decisions | code |
| WQ-12 | Custom browser arguments keep WebView2's defaults | `additionalBrowserArgs` without `msWebOOUI,msPdfOOUI,msSmartScreenProtection` | code |
| WQ-13 | Dark mode works on Linux | theme only from `prefers-color-scheme`; no in-app theme setting | Linux |
