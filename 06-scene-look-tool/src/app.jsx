/*
 * Copyright (c) 2020-present Prolincur Technologies LLP.
 * SPDX-License-Identifier: MIT
 */

import React from 'react'
import { Alert } from 'antd'
import { Studio3d, setApiToken } from 'vectraxd-viewer'
import { SCENE_LOOKS } from './sceneLooks'
import { SceneLookTester } from './SceneLookTester'

const API_KEY = import.meta.env.VITE_VECTRAXD_API_KEY

setApiToken(API_KEY)

const MODELS = [{ url: '/tanker.glb', selector: 'glb' }]

// environment applies 'environment'; lights applies 'lights' (a look sets both)
const TOOLS = ['environment', 'lights', 'colorAssigner', 'background']

function App() {
  const [toolsData, setToolsData] = React.useState({
    colorAssigner: { autoAssignColor: true },
    environment: SCENE_LOOKS.studio.environment,
    lights: SCENE_LOOKS.studio.lights,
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

  const updateSceneLook = (environment) => context.setToolsData('environment', environment)

  const applyLook = (name) => {
    const look = SCENE_LOOKS[name]
    if (!look) return
    context.setToolsData('environment', look.environment)
    context.setToolsData('lights', look.lights)
  }

  return (
    <div className="app">
      <header className="header">
        <strong>VectraXD Viewer</strong> - Scene Look example
      </header>
      {!API_KEY && (
        <Alert
          type="warning"
          banner
          message="VITE_VECTRAXD_API_KEY is not set - see README. The model will show a licence error."
        />
      )}
      <main className="viewer" style={{ display: 'flex' }}>
        <SceneLookTester
          value={toolsData.environment}
          onChange={updateSceneLook}
          onLook={applyLook}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <Studio3d models={MODELS} tools={TOOLS} context={context} showModal={false} />
        </div>
      </main>
    </div>
  )
}

export default App
