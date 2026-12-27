# Wiring Diagram Builder (Base44)

A web app for building HVAC and electrical wiring diagrams (drag-and-drop components, routed wires, export/save). Built with React + Vite and runs with Base44 (local backend via `base44 dev` or hosted backend in remote mode).

## What’s in this repo

- `src/` — frontend (diagram editor, palette, canvas)
- `base44/` — Base44 app config (e.g. `config.jsonc`, `env.jsonc`)
- Key editor files: `src/pages/DiagramEditor.jsx`, `src/components/diagram/*` (routing, symbols, toolbar, palette, footer, diagram info dialog)

## Recent / notable editor behavior

- **Canvas snapping:** components snap to a 24px grid on placement and while dragging; nodes are clamped to the canvas.
- **No overlapping components:** placement is blocked if it would overlap another component (small padding); dragging blocks moves that would overlap (live).
- **Wires:** terminal-to-terminal wires are routed around components and drawn as **orthogonal paths with rounded corner fillets** (schematic-friendly). Routing tries to avoid passing through parts.
- **Touch/Android:** node dragging uses touch handlers; while dragging the canvas scroll is prevented so nodes can be moved on touch devices (browser behavior can vary).
- **Diagram info block:** click the footer block (or the toolbar **Diagram info** button) to set the company/business name, company details, contact no., diagram info and logo. Long business names, titles and details wrap instead of being clipped, and the footer height expands to fit the content.
- **Saving/export:** use in-app Save/Export actions (toolbar). PNG/PDF exports crop to diagram bounds including the full footer, wait for fonts and logos before capture, and render the complete company/business name without bottom clipping. See `FUTURE_UPDATES.md` for other export follow-ups.

## Prerequisites

1. Clone the repository and `cd` into it.
2. Install dependencies: `npm install`
3. Install the Base44 CLI: `npm install -g base44@latest`
4. Install [Deno](https://docs.deno.com/runtime/getting_started/installation/) (required for local Base44 backend).

Useful: `base44 --help` and [CLI reference](https://docs.base44.com/developers/references/cli/commands/introduction).

## Run locally (recommended)

From the project root:

```bash
base44 login   # once per machine
base44 link    # once per clone (writes base44/.app.jsonc, gitignored)
base44 dev     # runs local backend + frontend (per repo config)
```

Open the URL printed by `base44 dev` (commonly `http://localhost:5173`).

Important notes:

- Every fresh clone needs `base44 link`. Your app id is in the Builder URL (`app.base44.com/apps/<id>/...`); see `base44 link --help`.
- This repo is configured so `base44 dev` runs the frontend (`base44/config.jsonc` `site.serveCommand`). Do **not** run `npm run dev` alone expecting full functionality, and avoid running it alongside `base44 dev` on conflicting ports.
- A published app may be required for the frontend to load correctly in some local-dev flows; local entity data is often in-memory and resets when the local backend restarts. See [Local development overview](https://docs.base44.com/developers/backend/overview/local-dev/local-development-overview).

## Frontend only, against hosted backend

```bash
base44 dev --remote
```

⚠️ Writes go to your app’s **production** data. Use with care.

## Install / open offline (PWA)

The production build registers a service worker and precaches the app shell, icons, branding and assets so the installed app can open without the dev server.

1. Build and serve the production app on the **same origin** you installed the PWA from (use `localhost`, not `127.0.0.1`, if that is what the installed app uses):
   ```bash
   npm run build
   npm run preview -- --host localhost --port 5173
   ```
2. Open `http://localhost:5173` (or launch the installed app) once while the server is running and wait for it to finish loading, so Chrome installs/activates the service worker and caches the files. You can verify in DevTools console:
   ```js
   navigator.serviceWorker.ready.then((r) => console.log(r.active?.state))
   ```
   It must log `activated`, and DevTools → Application → Service Workers should show `/sw.js` activated.
3. Stop the server. The installed app should now open offline using local browser storage.

Notes:
- The installed app is only a shortcut to its origin. `base44 dev` / `npm run dev` serve the development bundle and do **not** register a service worker, so an app installed from the dev server will always fail once that server stops. Open it once from the production preview on the same origin to install the offline cache (or uninstall/reinstall it from the preview).
- `localhost` and `127.0.0.1` are different origins, and each has its own service worker and localStorage data. Use the same host and port as the installed app.
- Offline installation requires **HTTPS or `http://localhost`**; service workers are not available on plain `http://` LAN/IP addresses.
- Diagrams are still stored in this browser’s localStorage when the Base44 backend is unavailable.
- For a native desktop/mobile app that never needs a server, use a Tauri **build** (`npx tauri build` or `npx tauri android build --apk`) — these embed `dist`. Only `tauri dev` / `tauri android dev` need the dev server at `http://localhost:5173`.
- GitHub Actions builds a Linux bundle and an Android APK (download under the workflow run’s **Artifacts**); the APK can be installed directly on Android with no server needed.

## Sync changes back to Base44

1. Ensure this repo has a Git remote and push your changes.
2. Open the dashboard: `base44 dashboard open`
3. Click **Publish** in the dashboard (per your workflow).

## Scripts (reference)

- `npm install` — install dependencies
- `npm run lint` — ESLint (if configured)
- `npm run build` — production build (Vite)

Prefer `base44 dev` for the full local experience.

## Docs & support

- GitHub/local dev (Base44): https://docs.base44.com/developers/app-code/local-development/github
- Local development overview: https://docs.base44.com/developers/backend/overview/local-dev/local-development-overview
- Support: https://app.base44.com/support
