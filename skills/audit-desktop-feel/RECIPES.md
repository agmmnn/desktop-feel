<!-- Copied from skills/desktop-native/RECIPES.md by scripts/sync-shared.mjs. Edit the source, not this file. -->

# Where fixes go, per framework

Defaults from each framework's official starter. Projects move things; confirm by finding the CSS file the root layout imports.

| Framework | Global CSS | Root layout / entry | Client-only code | Production check | Tauri note |
| --- | --- | --- | --- | --- | --- |
| Vite + React | `src/index.css` | `src/main.tsx` | anywhere | `import.meta.env.PROD` | root element is `#root`; give it `height: 100%` |
| Next.js (App Router) | `app/globals.css` | `app/layout.tsx` | `"use client"` component, effects in `useEffect` | `process.env.NODE_ENV === "production"` | needs `output: "export"`; see WQ-07, WQ-08 |
| React Router (framework mode) | `app/app.css` | `app/root.tsx` | effects in `useEffect` | `import.meta.env.PROD` | run as SPA (`ssr: false`) |
| TanStack Start | `src/styles.css` | `src/routes/__root.tsx` | effects in `useEffect` | `import.meta.env.PROD` | SPA mode (`spa: { enabled: true }`) |
| Astro | `src/styles/global.css` | `src/layouts/*.astro` | a framework island with `client:load` | `import.meta.env.PROD` | static output |
| SvelteKit | `src/app.css` | `src/routes/+layout.svelte` | `onMount` | `!dev` from `$app/environment` | `adapter-static`, `ssr = false` in the root layout |

Rules that apply everywhere:

- Put document-level listeners (DN-06, DN-08, DN-14 click handler, DN-18) in one client-only module mounted once at the root, not in pages.
- Never touch `window`, `document` or `@tauri-apps/api` at module top level in Next.js, React Router, Start, Astro or SvelteKit. Import Tauri APIs inside effects or with `await import(...)` (WQ-07).
- Gate browser-behavior guards (DN-06, DN-07, DN-08) on **production and inside the shell**, never on production alone. Find out first whether the same build also runs in a browser: a web version, a dev server opened in a browser tab, a frontend served by a local daemon.
  - Tauri: `isTauri()` from `@tauri-apps/api/core`.
  - Electron: expose a flag from the preload script (`contextBridge.exposeInMainWorld("desktop", { isElectron: true })`) and check `window.desktop?.isElectron`. Reuse the flag the app already has if there is one.
