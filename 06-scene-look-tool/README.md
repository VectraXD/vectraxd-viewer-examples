# scene-look-tool

Drive the viewer's scene look (environment, tone mapping, ground shadow and lights) from your own
panel, through the tools data that `Studio3d` from `vectraxd-viewer` reads and writes.

## What it shows

- `Studio3d` with a controlled `context`: the app owns the tools data and the viewer reads it with
  `getToolsData` and writes changes back with `setToolsData`
- The `environment` tool, which applies the `environment` data, and the `lights` tool, which
  applies the `lights` data
- Named looks (**Studio** and **Technical**) that set `environment` and `lights` together
- A custom side panel that edits `environment` field by field: editing any field switches the look to
  `custom`
- Setting the API key with `setApiToken`

## How it works

[`src/app.jsx`](src/app.jsx) keeps the tools data in React state and hands it to the viewer through
`context`:

```jsx
import { Studio3d, setApiToken } from 'vectraxd-viewer'

setApiToken(import.meta.env.VITE_VECTRAXD_API_KEY)

const TOOLS = ['environment', 'lights', 'colorAssigner', 'background']

const [toolsData, setToolsData] = React.useState({
  colorAssigner: { autoAssignColor: true },
  environment: SCENE_LOOKS.studio.environment,
  lights: SCENE_LOOKS.studio.lights,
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

Applying a look writes both keys:

```js
context.setToolsData('environment', look.environment)
context.setToolsData('lights', look.lights)
```

### The `environment` data

```js
{
  look: 'studio',                 // 'studio' | 'technical' | 'custom'
  environment: { type: 'room', url: '', intensity: 0.6, rotation: 0 },
  toneMapping: { mode: 'aces', exposure: 1 },
  groundShadow: { visible: true, opacity: 0.5, blur: 2.5 },
}
```

| Field                   | Values                                                  |
| ----------------------- | ------------------------------------------------------- |
| `environment.type`      | `room`, `hdri` or `none`                                |
| `environment.url`       | HDRI file (`.hdr` / `.exr`), used when `type` is `hdri` |
| `environment.intensity` | 0 to 3                                                  |
| `environment.rotation`  | 0 to 360 degrees                                        |
| `toneMapping.mode`      | `agx`, `aces`, `neutral`, `linear` or `none`            |
| `toneMapping.exposure`  | 0 to 3                                                  |
| `groundShadow.visible`  | `true` / `false`                                        |
| `groundShadow.opacity`  | 0 to 1                                                  |
| `groundShadow.blur`     | 0 to 5                                                  |

The ranges are the ones the example's panel offers.

### The `lights` data

```js
{
  headlight: 1.2,
  lights: [
    { type: 'AmbientLight', color: '#ffffff', intensity: 0.1 },
    { type: 'DirectionalLight', color: '#ffffff', intensity: 1.2, position: [5, 10, 7.5], castShadow: true },
  ],
}
```

### Files

| File                                                 | What it does                                                     |
| ---------------------------------------------------- | ---------------------------------------------------------------- |
| [`src/app.jsx`](src/app.jsx)                         | Owns the tools data, applies looks, renders the panel and viewer |
| [`src/sceneLooks.js`](src/sceneLooks.js)             | The Studio and Technical looks, same values as the viewer's own  |
| [`src/SceneLookTester.jsx`](src/SceneLookTester.jsx) | The side panel that edits `environment`                          |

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

3. Open http://localhost:5531. The car model opens with the **Studio** look. Pick another look, or
   change any setting in the **Scene Look** panel on the left, and the viewer updates.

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

**HDRI environment shows nothing**

The URL must point to a `.hdr` or `.exr` file the browser can fetch (the server must allow
cross-origin requests).
