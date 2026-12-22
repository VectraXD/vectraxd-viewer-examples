/*
 * Copyright (c) 2020-present Prolincur Technologies LLP.
 * SPDX-License-Identifier: MIT
 */

import { InputNumber, Switch } from 'antd'

const BOOLEANS = ['autoRotate', 'enablePan', 'enableRotate', 'enableZoom', 'enableDamping']
const NUMBERS = [
  'rotateSpeed',
  'zoomSpeed',
  'minZoom',
  'maxZoom',
  'minAzimuthAngle',
  'maxAzimuthAngle',
  'minPolarAngle',
  'maxPolarAngle',
  'minDistance',
  'maxDistance',
]

const OrbitControlPanel = ({ value, onChange, lastReported }) => (
  <div style={{ width: 340, padding: 12, overflow: 'auto', borderRight: '1px solid #ddd' }}>
    <h4>Orbit Controls data</h4>

    {BOOLEANS.map((key) => (
      <div key={key} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span>{key}</span>
        <Switch checked={!!value[key]} onChange={(v) => onChange({ ...value, [key]: v })} />
      </div>
    ))}

    {NUMBERS.map((key) => (
      <div key={key} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span>{key}</span>
        <InputNumber
          style={{ width: 120 }}
          value={value[key]}
          placeholder="null"
          step={0.1}
          onChange={(v) => onChange({ ...value, [key]: v ?? null })}
        />
      </div>
    ))}

    <h4 style={{ marginTop: 16 }}>Value you send to the viewer</h4>
    <pre style={{ fontSize: 11 }}>
      {JSON.stringify({ cameraControls: { mode: 'orbit', orbit: value } }, null, 2)}
    </pre>

    <h4>Last reported by setToolsData</h4>
    <pre style={{ fontSize: 11 }}>
      {lastReported ? JSON.stringify(lastReported, null, 2) : 'Nothing reported yet'}
    </pre>
  </div>
)

export { OrbitControlPanel }
