/*
 * Copyright (c) 2020-present Prolincur Technologies LLP.
 * SPDX-License-Identifier: MIT
 */

import React from 'react'
import { PARTS, pickRandom } from './utils/configurator-utils'
import { applyColor } from './utils/colors'
import { S } from './utils/style.js'

export function Configurator({ models }) {
  const [choice, setChoice] = React.useState({})

  const roots = React.useMemo(() => (models || []).map((m) => m.root).filter(Boolean), [models])

  // When the models load, pick a random colour from each part's palette (user picks are kept)
  React.useEffect(() => {
    if (!roots.length) return
    setChoice((prev) => ({ ...pickRandom(), ...prev }))
  }, [roots])

  // Apply the chosen colours to the meshes whenever a pick changes or the models reload
  React.useEffect(() => {
    Object.entries(choice).forEach(([part, color]) => applyColor(roots, part, color))
  }, [roots, choice])

  return (
    <div style={S.wrap}>
      <h3 style={S.title}>Customize T-shirt</h3>
      <p style={S.subtitle}>Pick a colour for each part</p>

      {PARTS.map((part) => (
        <div key={part.name} style={S.card}>
          <div style={S.cardHead}>
            <span style={S.label}>{part.label}</span>
            <span style={S.value}>
              <span style={{ ...S.dot, background: choice[part.name] || 'transparent' }} />
              {choice[part.name] || 'default'}
            </span>
          </div>
          <div style={S.swatches}>
            {part.colors.map((color) => (
              <button
                key={color}
                type="button"
                title={color}
                aria-label={`${part.label} ${color}`}
                aria-pressed={choice[part.name] === color}
                onClick={() => setChoice((prev) => ({ ...prev, [part.name]: color }))}
                style={S.swatch(color, choice[part.name] === color)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
