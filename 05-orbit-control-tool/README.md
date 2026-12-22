# orbit-control-tool

Control how the camera orbits, pans and zooms in `Studio3d` from `vectraxd-viewer` from your own
panel, through the `cameraControls` tools data.

## What it shows

- `Studio3d` with a controlled `context`: the app owns the tools data, the viewer reads it with
  `getToolsData` and writes changes back with `setToolsData`
- The `cameraControls` tool, which applies the `cameraControls` data (`orbit`) to the camera
- A side panel that edits every orbit setting (auto-rotate, pan, rotate, zoom, damping, angle and
  distance limits) and shows the exact value sent to the viewer
- Setting lights through the `lights` data
- Setting the API key with `setApiToken`

## How it works

[`src/app.jsx`](src/app.jsx) keeps the tools data in React state and hands it to the viewer through
`context`:

```jsx
import { Studio3d, setApiToken } from 'vectraxd-viewer'

setApiToken(import.meta.env.VITE_VECTRAXD_API_KEY)

const TOOLS = ['cameraControls', 'anchors', 'lights', 'colorAssigner']

const [toolsData, setToolsData] = React.useState({
  colorAssigner: { autoAssignColor: true },
  lights: LIGHTS,
  cameraControls: { mode: 'orbit', orbit: ORBIT_PRESET },
})

const context = React.useMemo(
  () => ({
    getToolsData: (key) => toolsData[key],
    setToolsData: (key, value) => setToolsData((prev) => ({ ...prev, [key]: value })),
  }),
  [toolsData]
)

<Studio3d models={MODELS} tools={TOOLS} context={context} showModal={false} />
```

`cameraControls` is one value: `mode` picks the controls in use, and each mode keeps its settings
under its own field (`orbit`, `firstPerson`). The panel replaces `orbit` on every change and keeps
the rest of the value:

```js
const updateOrbit = (orbit) =>
  setToolsData((prev) => ({ ...prev, cameraControls: { ...prev.cameraControls, orbit } }))
```

### The `cameraControls.orbit` settings

```js
{
  autoRotate: true,
  enablePan: false,
  enableRotate: true,
  rotateSpeed: 1,
  enableZoom: true,
  zoomSpeed: 1,
  minZoom: 0,
  maxZoom: null,
  enableDamping: false,
  minAzimuthAngle: null,
  maxAzimuthAngle: null,
  minPolarAngle: 0,
  maxPolarAngle: null,
  minDistance: 0,
  maxDistance: null,
}
```

| Field                                     | Description                                  |
| ----------------------------------------- | -------------------------------------------- |
| `autoRotate`                              | Spin the camera around the model on its own  |
| `enablePan`, `enableRotate`, `enableZoom` | Turn each mouse/touch interaction on or off  |
| `rotateSpeed`, `zoomSpeed`                | Speed of rotating and zooming                |
| `enableDamping`                           | Ease the camera to a stop instead of halting |
| `minZoom`, `maxZoom`                      | Zoom limits                                  |
| `minAzimuthAngle`, `maxAzimuthAngle`      | Horizontal rotation limits, in radians       |
| `minPolarAngle`, `maxPolarAngle`          | Vertical rotation limits, in radians         |
| `minDistance`, `maxDistance`              | How close and how far the camera can get     |

`null` means no limit. In the panel, clear a number field to set it to `null`.

### Files

| File                                                     | What it does                                              |
| -------------------------------------------------------- | --------------------------------------------------------- |
| [`src/app.jsx`](src/app.jsx)                             | Owns the tools data, renders the panel and the viewer     |
| [`src/OrbitControlPanel.jsx`](src/OrbitControlPanel.jsx) | The side panel: switches, number inputs and the JSON sent |

## Prerequisites

- Node.js 18 or later and [pnpm](https://pnpm.io/)
- A VectraXD API key. Without one, the page loads but the model shows "3D viewer licence is invalid
  or has expired". [Get in touch](https://vectraxd.com) to request a key.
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

3. Open http://localhost:5531. The bridge-garden model opens and auto-rotates. Change any
   setting in the **Orbit Controls data** panel on the left and the camera follows it.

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

## Model

See [CREDITS.md](../CREDITS.md) for the model's author, source and licence.

## Troubleshooting

**"3D viewer licence is invalid or has expired"**

- The key is missing: check that `.env` is in this folder, the variable is named exactly
  `VITE_VECTRAXD_API_KEY`, and the value has no quotes or spaces. The yellow "not set" banner
  disappears once the key is picked up.
- `.env` was changed while the dev server was running: restart `pnpm dev`.

**The camera can't be dragged or zoomed**

Check `enableRotate`, `enablePan` and `enableZoom` in the panel, and that the min/max limits don't
leave no room to move (for example `minDistance` larger than `maxDistance`).
