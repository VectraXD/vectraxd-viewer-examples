/*
 * Copyright (c) 2020-present Prolincur Technologies LLP.
 * SPDX-License-Identifier: MIT
 */

import { Card, Divider, Input, Select, Slider, Switch, Typography } from 'antd'
import { SCENE_LOOKS } from './sceneLooks'

const LOOK_OPTIONS = [
  ...Object.entries(SCENE_LOOKS).map(([value, look]) => ({ value, label: look.label })),
  { value: 'custom', label: 'Custom', disabled: true },
]

const ENV_TYPES = [
  { value: 'room', label: 'Room' },
  { value: 'hdri', label: 'HDRI' },
  { value: 'none', label: 'None' },
]

const TONE_MODES = [
  { value: 'agx', label: 'AgX' },
  { value: 'aces', label: 'ACES' },
  { value: 'neutral', label: 'Neutral' },
  { value: 'linear', label: 'Linear' },
  { value: 'none', label: 'None' },
]

const DEFAULTS = {
  environment: { type: 'room', url: '', intensity: 1, rotation: 0 },
  toneMapping: { mode: 'agx', exposure: 1 },
  groundShadow: { visible: true, opacity: 0.5, blur: 2.5 },
}

const Row = ({ label, children }) => (
  <div style={{ marginBottom: 12 }}>
    <Typography.Text>{label}</Typography.Text>
    {children}
  </div>
)

/**
 * value    – current tools data 'environment'
 * onChange – (nextSceneTool) => void
 * onLook   – (lookName) => void, applies a named look (environment + lights)
 */
export function SceneLookTester({ value, onChange, onLook }) {
  const env = { ...DEFAULTS.environment, ...value?.environment }
  const tone = { ...DEFAULTS.toneMapping, ...value?.toneMapping }
  const shadow = { ...DEFAULTS.groundShadow, ...value?.groundShadow }

  // Editing any field turns the look into 'custom', like the viewer's own panel
  const update = (section, field, fieldValue) =>
    onChange({
      ...value,
      environment: env,
      toneMapping: tone,
      groundShadow: shadow,
      [section]: {
        ...{ environment: env, toneMapping: tone, groundShadow: shadow }[section],
        [field]: fieldValue,
      },
      look: 'custom',
    })

  return (
    <Card title="Scene Look" size="small" style={{ width: 300, overflow: 'auto' }}>
      <Row label="Look">
        <Select
          value={value?.look || null}
          placeholder="Pick a look"
          options={LOOK_OPTIONS}
          onChange={onLook}
          style={{ width: '100%' }}
        />
      </Row>

      <Divider orientation="left" plain>
        Environment
      </Divider>
      <Row label="Type">
        <Select
          value={env.type}
          options={ENV_TYPES}
          onChange={(v) => update('environment', 'type', v)}
          style={{ width: '100%' }}
        />
      </Row>
      {env.type === 'hdri' && (
        <Row label="HDRI url (.hdr / .exr)">
          <Input value={env.url} onChange={(e) => update('environment', 'url', e.target.value)} />
        </Row>
      )}
      {env.type !== 'none' && (
        <>
          <Row label={`Intensity (${env.intensity})`}>
            <Slider
              min={0}
              max={3}
              step={0.05}
              value={env.intensity}
              onChange={(v) => update('environment', 'intensity', v)}
            />
          </Row>
          <Row label={`Rotation (${env.rotation}°)`}>
            <Slider
              min={0}
              max={360}
              step={1}
              value={env.rotation}
              onChange={(v) => update('environment', 'rotation', v)}
            />
          </Row>
        </>
      )}

      <Divider orientation="left" plain>
        Tone Mapping
      </Divider>
      <Row label="Mode">
        <Select
          value={tone.mode}
          options={TONE_MODES}
          onChange={(v) => update('toneMapping', 'mode', v)}
          style={{ width: '100%' }}
        />
      </Row>
      <Row label={`Exposure (${tone.exposure})`}>
        <Slider
          min={0}
          max={3}
          step={0.05}
          value={tone.exposure}
          onChange={(v) => update('toneMapping', 'exposure', v)}
        />
      </Row>

      <Divider orientation="left" plain>
        Ground Shadow
      </Divider>
      <Row label="Visible">
        <div>
          <Switch checked={shadow.visible} onChange={(v) => update('groundShadow', 'visible', v)} />
        </div>
      </Row>
      {shadow.visible && (
        <>
          <Row label={`Opacity (${shadow.opacity})`}>
            <Slider
              min={0}
              max={1}
              step={0.05}
              value={shadow.opacity}
              onChange={(v) => update('groundShadow', 'opacity', v)}
            />
          </Row>
          <Row label={`Blur (${shadow.blur})`}>
            <Slider
              min={0}
              max={5}
              step={0.1}
              value={shadow.blur}
              onChange={(v) => update('groundShadow', 'blur', v)}
            />
          </Row>
        </>
      )}
    </Card>
  )
}
