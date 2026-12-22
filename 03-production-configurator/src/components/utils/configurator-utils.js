/*
 * Copyright (c) 2020-present Prolincur Technologies LLP.
 * SPDX-License-Identifier: MIT
 */

export const PARTS = [
  { name: 'body_front', label: 'Front', colors: ['#e63946', '#2a9d8f', '#264653', '#f4a261'] },
  { name: 'body_back', label: 'Back', colors: ['#457b9d', '#e9c46a', '#6d597a', '#1d3557'] },
  { name: 't_body_collar', label: 'Collar', colors: ['#000000', '#ffffff', '#ff006e', '#8338ec'] },
  {
    name: 't_hand_left',
    label: 'Left sleeve',
    colors: ['#06d6a0', '#ef476f', '#ffd166', '#118ab2'],
  },
  {
    name: 't_hand_right',
    label: 'Right sleeve',
    colors: ['#fb8500', '#023047', '#8ecae6', '#bc4749'],
  },
  {
    name: 't_button',
    label: 'Buttons',
    colors: ['#ffffff', '#000000', '#ff0000', '#002fff'],
  },
]

export const pickRandom = () =>
  Object.fromEntries(
    PARTS.map((part) => [part.name, part.colors[Math.floor(Math.random() * part.colors.length)]])
  )
