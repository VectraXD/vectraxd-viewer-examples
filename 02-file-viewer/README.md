# file-viewer

A 3D file viewer in a few lines: drop a file, or pass `?model=<url>`, and it opens in `Viewer3d`
from `vectraxd-viewer`.

## What it shows

- `Viewer3d` without `models`: a drop zone. `onSelect` receives the picked files
- `Viewer3d` with `models`: the viewer, with a chosen set of toolbar tools (`tools`), the scene tree
  (`showDomTree`) and a close button (`onClose`)
- Opening a model straight from a URL with `?model=<url>`
- Setting the API key with `setApiToken`

## How it works

[`src/app.jsx`](src/app.jsx) sets the API key once, at module level, and switches between the drop
zone and the viewer:

```jsx
import { Viewer3d, setApiToken } from 'vectraxd-viewer'

setApiToken(import.meta.env.VITE_VECTRAXD_API_KEY)

const [models, setModels] = React.useState(null)

models ? (
  <Viewer3d models={models} tools={TOOLS} showDomTree onClose={() => setModels(null)} />
) : (
  <Viewer3d onSelect={setModels} />
)
```

The drop zone reports files as `[{ url, extension, selector, ... }]`, the same shape `models` takes,
so they go straight back to the viewer.

## Prerequisites

- Node.js 18 or later and [pnpm](https://pnpm.io/)
- A VectraXD API key. Without one, the drop zone loads but opening a model shows "3D viewer licence
  is invalid or has expired". [Get in touch](https://vectraxd.com) to request a key.
- `vectraxd-viewer` comes from npm.

## Run it

1. Copy `.env.example` to `.env` (it is git-ignored) and fill in your API key:

   ```bash
   cp .env.example .env
   ```

2. Install and start:

   ```bash
   pnpm install
   pnpm dev
   ```

3. Open http://localhost:5531 and drop a 3D file (for example `.glb`, `.obj`, `.stl`, `.ifc`,
   `.dxf`) onto the drop zone.

   To open a model from a URL instead, add `?model=` with a URL the browser can fetch (the server
   must allow cross-origin requests), for example
   `http://localhost:5531/?model=https://example.com/model.glb`.

## Configuration

Set these in `.env`:

| Variable                | Description                                     |
| ----------------------- | ----------------------------------------------- |
| `VITE_VECTRAXD_API_KEY` | Your VectraXD API key. Required to open models. |

Vite reads `.env` only when it starts, so restart `pnpm dev` after changing it.

## Scripts

| Script         | What it does                      |
| -------------- | --------------------------------- |
| `pnpm dev`     | Start the dev server on port 5531 |
| `pnpm build`   | Build to `dist/`                  |
| `pnpm preview` | Serve the `dist/` build locally   |

## Troubleshooting

**"3D viewer licence is invalid or has expired" after dropping a model**

- The key is missing: check that `.env` is in this folder, the variable is named exactly
  `VITE_VECTRAXD_API_KEY`, and the value has no quotes or spaces. The yellow "not set" banner
  disappears once the key is picked up.
- `.env` was changed while the dev server was running: restart `pnpm dev`.

**"The 3D viewer could not be loaded"**

Check your network connection, then click **Retry**.
