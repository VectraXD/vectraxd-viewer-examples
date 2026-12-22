/*
 * Copyright (c) 2020-present Prolincur Technologies LLP.
 * SPDX-License-Identifier: MIT
 */

import React from 'react'
import { Alert } from 'antd'
import { Studio3d, setApiToken } from 'vectraxd-viewer'

const API_KEY = import.meta.env.VITE_VECTRAXD_API_KEY

setApiToken(API_KEY)

const MODELS = [{ url: '/LittlestTokyo.glb', selector: 'glb' }]

const LOADER_OPTIONS = {
  draco: true,
  bvh: true,
}

// The tour to start with: one stop per anchor, in the model's coordinates (y up; the street is at
// y = -200). An anchor's tag is one character. Clicking an anchor flies the camera to
// `cameraPosition`, looking at `cameraTarget`, and shows `popupMessage`.
const ANCHORS = {
  anchors: [
    {
      anchorTag: '1',
      popupMessage: 'Lucky cat: a giant maneki-neko keeps watch over the rooftops.',
      anchorPosition: [62, 230, 153],
      popupPosition: [62, 262, 153],
      cameraPosition: [192, 298, 281],
      cameraTarget: [53, 197, 144],
    },
    {
      anchorTag: '2',
      popupMessage: 'Ramen: the shop’s sign hangs over the street corner.',
      anchorPosition: [-244, 101, 151],
      popupPosition: [-244, 133, 151],
      cameraPosition: [-373, 195, 278],
      cameraTarget: [-234, 94, 142],
    },
    {
      anchorTag: '3',
      popupMessage: 'Panda: a billboard over the corner shop.',
      anchorPosition: [-173, 82, -126],
      popupPosition: [-173, 114, -126],
      cameraPosition: [-322, 190, -272],
      cameraTarget: [-164, 75, -117],
    },
    {
      anchorTag: '4',
      popupMessage: 'Tram: it runs along the back street.',
      anchorPosition: [90, -50, -270],
      popupPosition: [90, -18, -270],
      cameraPosition: [248, 15, -425],
      cameraTarget: [90, -100, -270],
    },
    {
      anchorTag: '5',
      popupMessage: 'Fox St.: a red postbox, a food stall and roadworks at street level.',
      anchorPosition: [109, -120, 197],
      popupPosition: [109, -88, 197],
      cameraPosition: [274, -101, 357],
      cameraTarget: [99, -151, 187],
    },
  ],
}

const LIGHTS = {
  headlight: 1,
  lights: [
    { type: 'HemisphereLight', color: '#ffffff', groundColor: '#444444', intensity: 1 },
    { type: 'DirectionalLight', color: '#ffffff', intensity: 1.5, position: [5, 10, 7.5] },
  ],
}

const TOOLS = ['anchors', 'lights']

const FRONT_SIDE = 0
const restoreOutlines = (root) => {
  root?.traverse((object) => {
    if (!object.isMesh) return
    for (const material of [].concat(object.material)) {
      if (material.name === 'outline' && material.side !== FRONT_SIDE) {
        material.side = FRONT_SIDE
        material.needsUpdate = true
      }
    }
  })
}

function App() {
  const [toolsData, setToolsData] = React.useState({ anchors: ANCHORS, lights: LIGHTS })

  const context = React.useMemo(
    () => ({
      getToolsData: (key) => toolsData[key],
      setToolsData: (key, value) => {
        setToolsData((prev) => ({ ...prev, [key]: value }))
      },
    }),
    [toolsData]
  )

  return (
    <div className="app">
      <header className="header">
        <strong>VectraXD Viewer</strong> - camera tour example
      </header>
      {!API_KEY && (
        <Alert
          type="warning"
          banner
          message="VITE_VECTRAXD_API_KEY is not set - see README. The model will show a licence error."
        />
      )}
      <main className="viewer">
        <Studio3d
          models={MODELS}
          tools={TOOLS}
          context={context}
          loaderOptions={LOADER_OPTIONS}
          onLoad={restoreOutlines}
          showModal={false}
        />
      </main>
    </div>
  )
}

export default App
