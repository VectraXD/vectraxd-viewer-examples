/*
 * Copyright (c) 2020-present Prolincur Technologies LLP.
 * SPDX-License-Identifier: MIT
 */

import React from 'react'
import { Alert } from 'antd'
import { Viewer3d, setApiToken } from 'vectraxd-viewer'

const API_KEY = import.meta.env.VITE_VECTRAXD_API_KEY

setApiToken(API_KEY)

// Toolbar tools to show once a model is open.
const TOOLS = [
  'cameraViews',
  'cameraViews:front',
  'cameraViews:top',
  'cameraViews:isometric',
  'displayMode',
  'displayMode:wireframe',
  'properties',
]

const FOOTER_PROPS = { label: 'Prolincur Viewer', url: 'https://prolincur.com' }

// Optional ?model=<url> to open a model straight away, e.g. ?model=https://example.com/part.glb.
// The viewer picks its loader from `selector` (the file extension).
const modelFromUrl = () => {
  const url = new URLSearchParams(window.location.search).get('model')
  if (!url) return null
  const extension = new URL(url).pathname.split('.').pop().toLowerCase()
  return [{ url, extension, selector: extension }]
}

function App() {
  const [models, setModels] = React.useState(modelFromUrl)

  // The drop zone reports the picked files as [{ url, extension, selector, ... }]; pass them
  // straight back to the viewer as `models`.
  const onSelect = React.useCallback((files) => {
    const picked = (files || []).filter((file) => file?.url && file?.extension)
    if (picked.length) setModels(picked)
  }, [])

  const onClose = React.useCallback(() => setModels(null), [])

  return (
    <div className="app">
      {!API_KEY && (
        <Alert
          type="warning"
          banner
          message="VITE_VECTRAXD_API_KEY is not set - see README. Opening a model will show a licence error."
        />
      )}
      <main className="viewer">
        {models ? (
          <Viewer3d
            models={models}
            tools={TOOLS}
            onClose={onClose}
            footerProps={FOOTER_PROPS}
            title="VectraXD Viewer"
          />
        ) : (
          <Viewer3d onSelect={onSelect} footerProps={FOOTER_PROPS} title="VectraXD Viewer" />
        )}
      </main>
    </div>
  )
}

export default App
