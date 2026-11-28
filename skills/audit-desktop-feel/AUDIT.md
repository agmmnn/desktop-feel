# Audit procedure

## 1. Context

Record at the top of `desktop-feel-plans/README.md`:

- Shell and version: `src-tauri/Cargo.toml` (`tauri = "2.x"`), `@tauri-apps/api` version.
- Framework and where global CSS and the root layout live (use `skills/desktop-native/RECIPES.md`).
- Target OSes: `bundle.targets` and platform config files (`tauri.<os>.conf.json`).
- Component library: shadcn (`components.json`), Radix, Base UI, other.
- Capability files: `src-tauri/capabilities/*.json`.

## 2. Scan

For each rule in RULES.md, search for its detect pattern. Useful starting searches:

| Rules | Search |
| --- | --- |
| DN-01 | `cursor-pointer`, `cursor: pointer` |
| DN-03, DN-04 | `select-none`, `user-select`, `select-text` |
| DN-05 | `<img`, `draggable` |
| DN-06 | `contextmenu` |
| DN-07, DN-08 | `zoomHotkeysEnabled`, `browserAcceleratorKeys`, `keydown` |
| DN-09–DN-11 | `overflow`, `overscroll`, `h-screen`, `100vh`, `min-h-screen` |
| DN-12 | `:focus`, `outline-none`, `focus-visible` |
| DN-13 | `"visible"`, `backgroundColor`, `on_page_load`, `.show()` |
| DN-14 | `on_navigation`, `openUrl`, `href="http` |
| DN-17 | `color-scheme` |
| DN-18 | `onFocusChanged`, `hasFocus` |
| DN-20–DN-22 | `allowLinkPreview`, `scrollBarStyle`, `alert(`, `confirm(`, `prompt(` |
| WC-* | `decorations`, `shadow`, `titleBarStyle`, `trafficLightPosition`, `data-tauri-drag-region`, `startDragging`, `windowEffects`, `transparent`, `minWidth`, `window-state`, `setTheme` |
| DD-* | `h-9`, `h-10`, `text-base`, `font-family`, `rounded-xl`, `shadow`, `tabular-nums` |
| DK-* | `metaKey`, `ctrlKey`, `Ctrl+`, `⌘`, `global-shortcut` |
| NM-* | `set_menu`, `Menu.new`, `MenuBuilder`, `TrayIcon` |
| DI-* | `single-instance`, `deep-link`, `fileAssociations`, `onCloseRequested`, `setBadgeCount`, `setProgressBar`, `startDrag`, `requestPermission`, `autostart`, `updater`, `setTitle` |
| WQ-* | `blur(`, `backdrop-filter`, `dragDropEnabled`, `strictPort`, `src-tauri/target`, top-level `window.`, `additionalBrowserArgs`, `prefers-color-scheme` |

Absence is also a finding: no `color-scheme`, no `minWidth`, no navigation guard.

## 3. Confirm

Open each match. Drop false positives (a `cursor-pointer` on an external link is correct). Keep a finding only if you can name the file, line, rule and fix.

## 4. Group into plans

A plan is the unit one agent executes in one sitting: one area, related files, one verification pass. Prefer 4–10 plans. Never mix "edit config" and "redesign layout" in one plan.

## 5. Write

Use PLAN-TEMPLATE.md. A plan must be executable by an agent that has not seen this audit: exact files, exact changes, exact checks.
