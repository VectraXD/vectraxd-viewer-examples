# vectraxd-viewer-examples

Examples of VectraXD Viewer.

Each example is self-contained in its own folder, with its own dependencies, source and README. Pick an example, go into its folder, and run it on its own.

![T-shirt configurator built with the VectraXD Viewer](images/screenshots/03-production-configurator.png)

## Screenshots

<table>
  <tr>
    <td><a href="01-getting-started"><img src="images/screenshots/01-getting-started.png" alt="A 3D viewer in one component"></a></td>
    <td><a href="02-file-viewer"><img src="images/screenshots/02-file-viewer.png" alt="Open almost any 3D file"></a></td>
  </tr>
  <tr>
    <td><a href="03-production-configurator"><img src="images/screenshots/03-production-configurator.png" alt="Build product configurators"></a></td>
    <td><a href="04-camera-tour"><img src="images/screenshots/04-camera-tour.png" alt="Guided camera tours"></a></td>
  </tr>
  <tr>
    <td><a href="05-orbit-control-tool"><img src="images/screenshots/05-orbit-control-tool.png" alt="Camera controls, your way"></a></td>
    <td><a href="06-scene-look-tool"><img src="images/screenshots/06-scene-look-tool.png" alt="Studio looks in one click"></a></td>
  </tr>
</table>

Click a screenshot to open its example. Models shown are credited in [CREDITS.md](CREDITS.md).

## Repository structure

```
.
├── README.md                  # This file
├── CREDITS.md                 # Authors and licences of the 3D models
├── LICENSE                    # MIT License of the example code
├── images/screenshots/        # Screenshots of the examples
├── <NN>-<example-name>/       # One folder per example, numbered in suggested reading order
│   ├── README.md              # What the example shows and how to run it
│   ├── package.json           # Example-specific dependencies and scripts
│   └── src/                   # Example source code
└── ...
```

## Examples

| Example                                                    | Description                                                                                         |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| [01-getting-started](./01-getting-started)                 | The smallest app: `Studio3d` from `vectraxd-viewer`, opening a bundled glTF model.                  |
| [02-file-viewer](./02-file-viewer)                         | Open dropped 3D files, or a model from a URL, in `Viewer3d`.                                        |
| [03-production-configurator](./03-production-configurator) | T-shirt configurator: recolour each part of a model from your own UI, with the viewer's scene tree. |
| [04-camera-tour](./04-camera-tour)                         | A guided camera tour of a city diorama: camera stops as app data, played with anchors.              |
| [05-orbit-control-tool](./05-orbit-control-tool)           | Control how the camera orbits, pans and zooms from your own panel, through `cameraControls`.        |
| [06-scene-look-tool](./06-scene-look-tool)                 | Drive the scene look (environment, tone mapping, ground shadow and lights) from your own panel.     |

<!--
Row format:
| [NN-example-name](./NN-example-name) | One-line description of what it shows. |
-->

## Running an example

```bash
cd <example-name>
pnpm install
pnpm dev
```

Every example has the same scripts: `pnpm dev` starts it, `pnpm build` builds it. Check the
example's own README for any extra steps.

## Contributing

Contributions are welcome, whether that's a new example, a fix to an existing one, or a documentation improvement.

### Workflow

1. Fork the repository and create a branch from `main` (for example `add-basic-viewer` or `fix-camera-example`).
2. Make your changes. Keep each pull request focused on one example or one fix.
3. Check that every example you touched installs and runs with the steps in its README.
4. Open a pull request against `main` that describes what changed and why. Add a screenshot if the change is visual.

### Guidelines

- Keep examples small and focused on one VectraXD Viewer feature.
- Match the code style of the existing examples.
- Don't commit `node_modules/`, build output, or secrets such as API keys or `.env` files.
- Keep 3D model files small, and only add models whose licence allows redistribution. Credit each model in [CREDITS.md](CREDITS.md) with its source URL, author and licence, and link to it from the example's README (see [3D models](#3d-models)).
- For bugs or ideas, open an issue before starting a large change.

### Adding a new example

1. Create a new folder at the root of this repository. Use the next number and a short, lowercase, hyphenated name (for example `07-basic-viewer`).
2. Add a `package.json` with the example's dependencies and `dev` and `build` scripts.
3. Put source code in `src/`.
4. Add a `README.md` in the folder that covers:
   - what the example shows
   - prerequisites
   - how to run it
5. Add a row for the example to the [Examples](#examples) table above.

Keep each example independent: don't import code from other example folders.

## License

The example code is released under the [MIT License](LICENSE). The 3D models are not: see below.

## 3D models

The 3D models in these examples are third-party files, included only to demonstrate VectraXD Viewer features. Each keeps its original licence, listed with its author and source in [CREDITS.md](CREDITS.md). Check that licence before using a model in your own work.

If you own a model in this repository and want it credited differently or removed, please open an issue.
