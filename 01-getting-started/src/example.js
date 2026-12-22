/*
 * Copyright (c) 2020-present Prolincur Technologies LLP.
 * SPDX-License-Identifier: MIT
 */

import React from 'react'
import { Alert, ConfigProvider, theme } from 'antd'
import { Studio3d } from 'vectraxd-viewer'

const API_KEY = process.env.REACT_APP_VECTRAXD_API_KEY

// 4x4 scale matrix, column-major. `scale`: one number for all axes, or [x, y, z]
const makeScaleMatrix = (scale) => {
  const [x, y, z] = Array.isArray(scale) ? scale : [scale, scale, scale]
  return [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]
}

// Served from public/. Keep it outside the component so the array stays the same between renders
const MODELS = [{ url: '/boom-box-model.glb', selector: 'glb', matrix: makeScaleMatrix(10) }]

function Example() {
  return (
    <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        {!API_KEY && (
          <Alert
            type="warning"
            banner
            message="REACT_APP_VECTRAXD_API_KEY is not set - see README. The model will show a licence error."
          />
        )}
        <div style={{ flex: 1, minHeight: 0 }}>
          <Studio3d models={MODELS} showDomTree>
            <ambientLight intensity={1.0} />
          </Studio3d>
        </div>
      </div>
    </ConfigProvider>
  )
}

export { Example }
