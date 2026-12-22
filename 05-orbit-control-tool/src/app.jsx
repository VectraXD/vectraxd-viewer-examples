/*
 * Copyright (c) 2020-present Prolincur Technologies LLP.
 * SPDX-License-Identifier: MIT
 */

import React from 'react'
import { Alert } from 'antd'
import { Studio3d, setApiToken } from 'vectraxd-viewer'
import { OrbitControlPanel } from './OrbitControlPanel'

const API_KEY = import.meta.env.VITE_VECTRAXD_API_KEY

setApiToken(API_KEY)

const MODELS = [{ url: '/bridge-garden.glb', selector: 'glb' }]

const LIGHTS = {
  headlight: 1,
  lights: [
    { type: 'HemisphereLight', color: '#ffffff', groundColor: '#444444', intensity: 1 },
    { type: 'DirectionalLight', color: '#ffffff', intensity: 1.5, position: [5, 10, 7.5] },
  ],
}

const TOOLS = ['cameraControls', 'anchors', 'lights', 'colorAssigner']

const ORBIT_PRESET = {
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

function App() {
  const [toolsData, setToolsData] = React.useState({
    colorAssigner: { autoAssignColor: true },
    lights: LIGHTS,
    // One value per feature: the controls in use and each mode's settings
    cameraControls: { mode: 'orbit', orbit: ORBIT_PRESET },
  })

  const context = React.useMemo(
    () => ({
      getToolsData: (key) => toolsData[key],
      setToolsData: (key, value) => {
        setToolsData((prev) => ({ ...prev, [key]: value }))
      },
    }),
    [toolsData]
  )

  const updateOrbit = (orbit) =>
    setToolsData((prev) => ({ ...prev, cameraControls: { ...prev.cameraControls, orbit } }))

  return (
    <div className="app">
      <header className="header">
        <strong>VectraXD Viewer</strong> - Orbit control tool example
      </header>
      {!API_KEY && (
        <Alert
          type="warning"
          banner
          message="VITE_VECTRAXD_API_KEY is not set - see README. The model will show a licence error."
        />
      )}
      <main className="viewer" style={{ display: 'flex' }}>
        <OrbitControlPanel
          value={toolsData.cameraControls?.orbit || ORBIT_PRESET}
          onChange={updateOrbit}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <Studio3d models={MODELS} tools={TOOLS} context={context} showModal={false} />
        </div>
      </main>
    </div>
  )
}

export default App
