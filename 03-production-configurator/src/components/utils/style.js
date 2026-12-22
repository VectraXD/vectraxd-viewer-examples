/*
 * Copyright (c) 2020-present Prolincur Technologies LLP.
 * SPDX-License-Identifier: MIT
 */

export const S = {
  wrap: {
    padding: 24,
    fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, sans-serif',
    color: '#111827',
  },
  title: { margin: '0 0 4px', fontSize: 20, fontWeight: 700 },
  subtitle: { margin: '0 0 20px', fontSize: 13, color: '#6b7280' },
  card: {
    padding: 14,
    marginBottom: 12,
    background: '#fff',
    border: '1px solid #e5e7eb',
    borderRadius: 12,
    boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
  },
  cardHead: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  label: { fontSize: 14, fontWeight: 600 },
  value: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    fontSize: 12,
    color: '#6b7280',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  },
  dot: { width: 12, height: 12, borderRadius: '50%', border: '1px solid #d1d5db' },
  swatches: { display: 'flex', gap: 10 },
  swatch: (color, selected) => ({
    width: 36,
    height: 36,
    padding: 0,
    borderRadius: '50%',
    background: color,
    cursor: 'pointer',
    border: '2px solid #fff',
    outline: selected ? '2px solid #111827' : '1px solid #d1d5db',
    outlineOffset: 1,
    boxShadow: selected ? '0 2px 6px rgba(0,0,0,0.25)' : 'none',
    transform: selected ? 'scale(1.08)' : 'none',
    transition: 'transform 0.12s, box-shadow 0.12s, outline 0.12s',
  }),
}
