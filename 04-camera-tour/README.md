# camera-tour

A guided camera tour of a city diorama. Each stop is an anchor in the scene: clicking it flies the
camera there and shows a caption. The tour itself is the app's data.

## What it shows

- Camera stops (anchors) passed to `Studio3d` as data, through `context.getToolsData('anchors')`
- `anchors`: the anchors in the scene, each flying the camera to its shot
- `lights`: the scene's lights, also passed as data (`lights`)

## How it works

[`src/app.jsx`](src/app.jsx) is the whole example. Each stop says where its anchor sits, where the
camera goes and what it looks at, in the model's coordinates (y up; the street is at y = -200):

```jsx
import { Studio3d, setApiToken } from 'vectraxd-viewer'

const STOPS = [
  {
    anchorTag: '1', // the anchor's label: one character
    popupMessage: 'Lucky cat: a giant maneki-neko keeps watch over the rooftops.', // shown on click
    anchorPosition: [62, 230, 153],
    popupPosition: [62, 262, 153],
    cameraPosition: [192, 298, 281],
    cameraTarget: [53, 197, 144],
  },
  // 2 Ramen, 3 Panda, 4 Tram, 5 Fox St.
]

const [toolsData, setToolsData] = React.useState({ anchors: { anchors: STOPS }, lights: LIGHTS })

const context = {
  getToolsData: (key) => toolsData[key],
  setToolsData: (key, value) => setToolsData((prev) => ({ ...prev, [key]: value })),
}

<Studio3d
  models={[{ url: '/LittlestTokyo.glb', selector: 'glb' }]}
  tools={['anchors', 'lights']}
  context={context}
  showModal={false}
  loaderOptions={{ draco: true, bvh: true }} // Draco: the model is compressed; bvh: fast hover and click
  onLoad={restoreOutlines} // draws the model's outlines front-side only
/>
```

The tour and the lights are plain JSON, so they can come from a file or an API.

`Studio3d` adds no lights of its own: without `lights` and `lights` data, the model
renders black.

## Prerequisites

- Node.js 18 or later and [pnpm](https://pnpm.io/)
- A VectraXD API key. Without one, the viewer shows "3D viewer licence is invalid or has expired".
  [Get in touch](https://vectraxd.com) to request a key.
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

3. Open http://localhost:5531 and click the anchors **1** to **5** in the scene. The home button
   (top right) goes back to the starting view. To change the tour, edit `ANCHORS` in
   [`src/app.jsx`](src/app.jsx).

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
