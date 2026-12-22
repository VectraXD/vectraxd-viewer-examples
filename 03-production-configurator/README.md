# product-configurator

A T-shirt configurator built on the VectraXD Viewer. It shows how to put the viewer in your own React app with `vectraxd-viewer`, and then customise the model it shows from your own UI.

## What it shows

- Rendering `Studio3d` from `vectraxd-viewer` like any other React component
- Setting the API key with `setApiToken`
- Opening a model from a URL with the `models` prop, and choosing which toolbar tools to enable with `tools`
- Sharing tool state with the viewer through the `context` prop (`getToolsData` / `setToolsData`)
- Reading the loaded models back with `onModelsChange`, and finding parts of the scene by object name
- A configurator panel that gives each T-shirt part (front, back, collar, left sleeve, right sleeve) its own colour palette. Starting colours are random, and picking a swatch updates the matching part of the model.
- The viewer's built-in scene tree (`showDomTree`): it lists the model's nodes, and selecting one highlights that part in the 3D view. The eye icons show or hide a node (reported through the `visibility` tools data).
- Using the node names from that tree to drive your own UI: the configurator finds each part by the same name it has in the tree

T-Shirt Configurator: scene tree on the left, the model in the viewer, and the colour panel on the right
The screen has three parts:

- **Left:** the viewer's scene tree, listing every node of the model (`t_hand_right`, `t_hand_left`, `body_front`, `body_back`, `t_body_collar`).
- **Centre:** the 3D viewer. Selecting a node in the tree highlights that part on the model.
- **Right:** the configurator panel, with a colour palette for each part.

## How it works

[`src/app.jsx`](src/app.jsx) sets the API key once, at module level, and renders `Studio3d`:

```jsx
import { Studio3d, setApiToken } from 'vectraxd-viewer'

setApiToken(import.meta.env.VITE_VECTRAXD_API_KEY)

const MODELS = [{ url: '/polo-t-shirt-v1.glb', selector: 'glb' }]
const TOOLS = ['lights', 'colorAssigner']

<Studio3d
  models={MODELS}
  tools={TOOLS}
  context={context}
  showDomTree
  showModal={false}
  onModelsChange={setModelEntries}
/>
```

It passes the loaded models to the configurator through `onModelsChange`. [`src/components/configurator.jsx`](src/components/configurator.jsx) looks up each part by name and sets its colour. Each mesh's material is cloned before its first change, so a colour never leaks to other parts that share a material.

The viewer uses your app's React and antd, so keep them on React 18 and antd 5.

### Scene tree and selection

The scene tree on the left is part of the viewer, so your app does not build it. Turn it on with one prop in `src/app.jsx`:

```jsx
<Studio3d showDomTree ... />
```

Selecting a node, in the tree or by clicking the model, highlights that part. The node names shown in the tree are the same names listed in `PARTS` (`src/components/utils/configurator-utils.js`), which is how the colour panel knows which mesh to change. To add a part to the panel, find its name in the tree and add it to `PARTS`.

## Prerequisites

- Node.js 18 or later and [pnpm](https://pnpm.io/)
- A VectraXD API key. Without one, the viewer loads but opening a model shows "3D viewer licence is invalid or has expired". [Get in touch](https://vectraxd.com) to request a key.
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

3. Open the URL Vite prints in the terminal. The T-shirt loads in the viewer, and the panel on the right changes the colour of each part.

## Configuration

Set these in `.env`:

| Variable                | Description                                     |
| ----------------------- | ----------------------------------------------- |
| `VITE_VECTRAXD_API_KEY` | Your VectraXD API key. Required to open models. |

Vite reads `.env` only when it starts, so restart `pnpm dev` after changing it.

## Customising it

- **Model:** change the `url` in `MODELS` in `src/app.jsx`. A path such as `/polo-t-shirt-v1.glb` is served from the `public/` folder.
- **Parts and colours:** edit `PARTS` in `src/components/utils/configurator-utils.js`. Each `name` must match the object name in your model exactly.
- **Toolbar:** change `TOOLS` in `src/app.jsx`.

## Scripts

| Script         | What it does                    |
| -------------- | ------------------------------- |
| `pnpm dev`     | Start the dev server            |
| `pnpm build`   | Build to `dist/`                |
| `pnpm preview` | Serve the `dist/` build locally |

## Model

See [CREDITS.md](../CREDITS.md) for the model's author, source and licence.

## Troubleshooting

**"3D viewer licence is invalid or has expired" after the model loads**

- The key is missing: check that `.env` is in this folder, the variable is named exactly `VITE_VECTRAXD_API_KEY`, and the value has no quotes or spaces.
- `.env` was changed while the dev server was running: restart `pnpm dev`.

**"The 3D viewer could not be loaded"**

Check your network connection, then click **Retry**.

**Version warnings in the console, or the viewer crashes on load**

Your app's `react`, `react-dom` or `antd` version doesn't match the viewer's. Use React 18 and antd 5.

**A part doesn't change colour**

Its name differs from the one in `PARTS`. Open the scene tree on the left and compare the node's name with the `name` in `PARTS`: they must match exactly.
