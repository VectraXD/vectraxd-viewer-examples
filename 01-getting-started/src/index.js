/*
 * Copyright (c) 2020-present Prolincur Technologies LLP.
 * SPDX-License-Identifier: MIT
 */

import React from 'react'
import ReactDOM from 'react-dom/client'
import { setApiToken } from 'vectraxd-viewer'
import './index.css'
import { Example } from './example'

setApiToken(process.env.REACT_APP_VECTRAXD_API_KEY)

const root = ReactDOM.createRoot(document.getElementById('root'))

root.render(
  <React.StrictMode>
    <Example />
  </React.StrictMode>
)
