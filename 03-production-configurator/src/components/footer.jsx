/*
 * Copyright (c) 2020-present Prolincur Technologies LLP.
 * SPDX-License-Identifier: MIT
 */

import React from 'react'

export function Footer() {
  return (
    <footer
      style={{
        height: 40,
        padding: '0 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f3f4f6',
        color: '#6b7280',
        fontFamily: 'sans-serif',
        fontSize: 13,
        flexShrink: 0,
      }}
    >
      T-Shirt Configurator built with
      <a
        href="https://vectraxd.com/"
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: 'inherit', fontWeight: 600, textDecoration: 'underline', margin: '0 4px' }}
      >
        @VectraXD
      </a>
      Viewer
    </footer>
  )
}
