# getting-started

The smallest app with the VectraXD Viewer: `Studio3d` from `vectraxd-viewer`, opening
`public/boom-box-model.glb` (a glTF model).

```jsx
import { Studio3d, setApiToken } from 'vectraxd-viewer'

setApiToken('<YOUR_API_KEY>')

<Studio3d models={[{ url: '/boom-box-model.glb', selector: 'glb' }]} showDomTree />
```

Dependencies: `vectraxd-viewer`, `react`, `react-dom` and `antd`.

## Run

```bash
cp .env.example .env   # and fill in your API key
pnpm install
pnpm dev               # webpack-dev-server on http://localhost:5531
```

## Configuration

Set these in `.env` (it is git-ignored):

| Variable                     | Purpose                                        |
| ---------------------------- | ---------------------------------------------- |
| `REACT_APP_VECTRAXD_API_KEY` | Your VectraXD API key, passed to `setApiToken` |

Only `REACT_APP_*` variables reach the app; unset ones read as `undefined`.

## What to change

In `src/example.js`:

- **Models:** `MODELS` lists the models to open. Put your files in `public/` and reference them by
  path, for example `{ url: '/my-model.glb', selector: 'glb' }`.
- **Tools:** `Studio3d` shows no tools unless you pass tool keys, for example
  `tools={['grid', 'measurements']}`.

## Files

| File                        |                                                       |
| --------------------------- | ----------------------------------------------------- |
| `src/index.js`              | Sets the API key, renders `Example`                   |
| `src/example.js`            | `Studio3d` with the model                             |
| `public/boom-box-model.glb` | The sample model                                      |
| `webpack.config.js`         | Dev server and build; copies `public/` into the build |

## Model

See [CREDITS.md](../CREDITS.md) for the model's author, source and licence.
