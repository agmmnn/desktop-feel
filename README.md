<a href="https://desktop-feel.vercel.app"><img src="site/assets/icon.svg" width="64" height="64" alt="desktop-feel logo"></a>

# desktop-feel

[desktop-feel.vercel.app](https://desktop-feel.vercel.app)

Skills that make a desktop app built with web technology stop feeling like a website in a window.

A web frontend inside Tauri or Electron gets a lot right for free and a handful of things quietly wrong: a hand cursor on every button, the whole window rubber-banding, a browser context menu with "Reload", a white flash on launch, ⌘C that stops working after you add a menu, a custom title bar that loses Windows Snap Layouts. None of these are hard to fix. Agents just don't know they are wrong.

These skills list those tells, explain why each one gives the app away, and fix them.

> Status: early draft. The rules and their CSS/JS fixes are shell-agnostic and apply to **Tauri** and **Electron**. Shell-level code (config, window, menu and plugin APIs) is written for **Tauri v2** so far; `ELECTRON.md` files are planned.

## Install

```bash
npx skills@latest add agmmnn/desktop-feel
```

Not sure where to start? Run `/desktop-feel` and describe what feels off.

## Skills

**Fix and build**

- **[desktop-native](skills/desktop-native/SKILL.md)** — Removes the tells one by one: cursor, selection, drag ghosts, context menu, zoom, reload keys, rubber-banding, focus rings, startup flash, external links.
- **[window-chrome](skills/window-chrome/SKILL.md)** — Title bar, drag regions, traffic lights, Windows caption buttons and Snap Layouts, native materials, window size and state.
- **[desktop-density](skills/desktop-density/SKILL.md)** — Pulls web-sized UI (shadcn defaults, 14–16px text, 36px buttons) down to desktop density.
- **[desktop-keyboard](skills/desktop-keyboard/SKILL.md)** — Platform modifiers, standard shortcuts, focus and list navigation.
- **[native-menus](skills/native-menus/SKILL.md)** — App menu, Edit menu, native context menus, tray.
- **[desktop-integration](skills/desktop-integration/SKILL.md)** — Single instance, deep links and opened files, unsaved changes on quit, dock and taskbar badges and progress, drag out, notifications, launch at login, updates.

**References**

- **[platform-conventions](skills/platform-conventions/SKILL.md)** — What differs between macOS, Windows and Linux: button order, quit behavior, settings, fonts, shortcut labels.
- **[webview-quirks](skills/webview-quirks/SKILL.md)** — WKWebView, WebView2 and WebKitGTK differences, Linux rendering, throttling, static-export pitfalls.

**Review and upkeep**

- **[review-desktop-ui](skills/review-desktop-ui/SKILL.md)** — Strict review of a diff against the desktop bar. Approval is earned.
- **[audit-desktop-feel](skills/audit-desktop-feel/SKILL.md)** — Audits the whole codebase and writes prioritized, self-contained plans another agent can execute.

**Router**

- **[desktop-feel](skills/desktop-feel/SKILL.md)** — Describe the situation, get the one skill (or short sequence) that fits.

## How the rules work

Every rule has a stable ID (`DN-04`, `WC-06` …). The same ID is used in a skill's fix section, in review and audit output, in [RULES.md](RULES.md) (with the pattern that detects it), and as an anchor on the site.

Each rule also says how it can be verified: from the **code**, or only in the running app on **macOS**, **Windows** or **Linux**. Skills report which is which instead of claiming everything is fixed. When a rule can't be verified from code, the skill asks for the output of the [diagnostic snippet](skills/desktop-native/DIAGNOSE.md).

Quick reference: [CHEATSHEET.md](CHEATSHEET.md).

## Repository layout

```
skills/<name>/SKILL.md    the skill, shell-agnostic
skills/<name>/TAURI.md    Tauri-specific code, read only when src-tauri/ exists
RULES.md                  index of every rule: ID, skill, detect pattern, verify
CHEATSHEET.md             one table, Problem → Solution → Rule
site/                     documentation site, generated from the files above
```

## Credits

The skill format (symptom table, fixes with their reason, baseline, never-ship table, short output) follows [Emil Kowalski's skills](https://github.com/emilkowalski/skills), in particular `mobile-native`. This project is the desktop counterpart.

## License

MIT
