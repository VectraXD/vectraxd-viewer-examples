/*
 * Copyright (c) 2020-present Prolincur Technologies LLP.
 * SPDX-License-Identifier: MIT
 */

import React from 'react'
import { Alert } from 'antd'
import { Studio3d, setApiToken } from 'vectraxd-viewer'
import { Configurator } from './components/configurator'
import { Header } from './components/header'
import { Footer } from './components/footer'

const API_KEY = import.meta.env.VITE_VECTRAXD_API_KEY

setApiToken(API_KEY)

const MODELS = [{ url: '/polo-t-shirt-v1.glb', selector: 'glb' }]

const LOADER_OPTIONS = {
  draco: true,
}

const LIGHTS = {
  headlight: 1,
  lights: [
    { type: 'HemisphereLight', color: '#ffffff', groundColor: '#444444', intensity: 1 },
    { type: 'DirectionalLight', color: '#ffffff', intensity: 1.5, position: [5, 10, 7.5] },
  ],
}

const TOOLS = ['lights', 'colorAssigner']

export default function App() {
  const [modelEntries, setModelEntries] = React.useState([])

  const [toolsData, setToolsData] = React.useState({
    colorAssigner: { autoAssignColor: true },
    lights: LIGHTS,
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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <Header title="T-Shirt Configurator" />
      {!API_KEY && (
        <Alert
          type="warning"
          banner
          message="VITE_VECTRAXD_API_KEY is not set - see README. The model will show a licence error."
        />
      )}

      <main style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        <div style={{ width: '70%', position: 'relative', overflow: 'hidden' }}>
          <div style={{ height: '100%' }}>
            <Studio3d
              displayName="Crew Neck T-Shirt"
              context={context}
              models={MODELS}
              showDomTree
              showModal={false}
              tools={TOOLS}
              enableDefaultForm
              loaderOptions={LOADER_OPTIONS}
              onModelsChange={setModelEntries}
            />
          </div>
        </div>
        <aside
          style={{
            width: '30%',
            overflowY: 'auto',
            borderLeft: '1px solid #e5e7eb',
            boxSizing: 'border-box',
          }}
        >
          <Configurator models={modelEntries} />
        </aside>
      </main>

      <Footer />
    </div>
  )
}
