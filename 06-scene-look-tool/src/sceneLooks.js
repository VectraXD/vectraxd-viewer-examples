/*
 * Copyright (c) 2020-present Prolincur Technologies LLP.
 * SPDX-License-Identifier: MIT
 */

export const SCENE_LOOKS = {
  studio: {
    label: 'Studio',
    environment: {
      look: 'studio',
      environment: { type: 'room', intensity: 0.6, rotation: 0 },
      toneMapping: { mode: 'aces', exposure: 1 },
      groundShadow: { visible: true, opacity: 0.5, blur: 2.5 },
    },
    lights: {
      headlight: 1.2,
      lights: [
        { type: 'AmbientLight', color: '#ffffff', intensity: 0.1 },
        { type: 'HemisphereLight', color: '#ffffff', groundColor: '#444444', intensity: 0.3 },
        {
          type: 'DirectionalLight',
          color: '#ffffff',
          intensity: 1.2,
          position: [5, 10, 7.5],
          castShadow: true,
        },
        { type: 'DirectionalLight', color: '#ffffff', intensity: 0.3, position: [-5, 5, -7.5] },
      ],
    },
  },
  technical: {
    label: 'Technical',
    environment: {
      look: 'technical',
      environment: { type: 'room', intensity: 0.4, rotation: 0 },
      toneMapping: { mode: 'neutral', exposure: 1 },
      groundShadow: { visible: false, opacity: 0.5, blur: 2.5 },
    },
    lights: {
      headlight: 1.5,
      lights: [{ type: 'AmbientLight', color: '#ffffff', intensity: 0.4 }],
    },
  },
}
