import React from 'react'
import type { ConversionCategory } from '../../types/index'
import { UNITS } from '../../hooks/useConversion'

interface Props {
  state: { category: ConversionCategory; fromUnit: string; toUnit: string; fromValue: string }
  onSetCategory: (c: ConversionCategory) => void
  onSetFromUnit: (u: string) => void
  onSetToUnit: (u: string) => void
  onSetFromValue: (v: string) => void
  onSwap: () => void
  convert: (val: string, from: string, to: string, cat: ConversionCategory) => string
  getAllResults: (val: string, from: string, cat: ConversionCategory) => { unit: string; label: string; result: string }[]
}

const CATEGORIES = Object.keys(UNITS) as ConversionCategory[]

const selectStyle: React.CSSProperties = {
  background: 'var(--bg-panel-alt)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border-active)',
  borderRadius: '8px',
  padding: '8px 10px',
  width: '100%',
  fontSize: '0.85rem',
  appearance: 'none',
  WebkitAppearance: 'none',
}

export default function ConversionPanel({ state, onSetCategory, onSetFromUnit, onSetToUnit, onSetFromValue, onSwap, convert, getAllResults }: Props) {
  const { category, fromUnit, toUnit, fromValue } = state
  const result = convert(fromValue, fromUnit, toUnit, category)
  const allResults = getAllResults(fromValue, fromUnit, category)
  const units = UNITS[category].units

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0', flex: 1, overflowY: 'auto' }}>
      {/* category pills */}
      <div style={{ display: 'flex', gap: '6px', padding: '8px', overflowX: 'auto', flexShrink: 0 }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => onSetCategory(cat)}
            style={{
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '0.72rem',
              fontWeight: 600,
              background: cat === category ? 'var(--btn-equals)' : 'var(--btn-operator)',
              color: cat === category ? 'var(--text-equals)' : 'var(--text-secondary)',
              border: 'none',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {UNITS[cat].label}
          </button>
        ))}
      </div>

      {/* converter */}
      <div style={{ padding: '0 10px 8px', flexShrink: 0 }}>
        <select style={selectStyle} value={fromUnit} onChange={e => onSetFromUnit(e.target.value)}>
          {units.map(u => <option key={u.key} value={u.key}>{u.label}</option>)}
        </select>

        <input
          type="number"
          value={fromValue}
          onChange={e => onSetFromValue(e.target.value)}
          placeholder="0"
          style={{
            width: '100%',
            background: 'var(--bg-display)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-active)',
            borderRadius: '8px',
            padding: '10px',
            fontSize: '1.4rem',
            fontFamily: "'JetBrains Mono', monospace",
            marginTop: '6px',
            outline: 'none',
            MozAppearance: 'textfield',
          } as React.CSSProperties}
        />

        <div style={{ display: 'flex', justifyContent: 'center', margin: '6px 0' }}>
          <button
            onClick={onSwap}
            style={{ background: 'var(--btn-operator)', border: 'none', color: 'var(--text-accent)', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', fontSize: '1rem' }}
          >⇅</button>
        </div>

        <select style={selectStyle} value={toUnit} onChange={e => onSetToUnit(e.target.value)}>
          {units.map(u => <option key={u.key} value={u.key}>{u.label}</option>)}
        </select>

        <div className="mono" style={{ fontSize: '1.6rem', color: 'var(--text-accent)', textAlign: 'right', marginTop: '8px', padding: '0 4px' }}>
          {result ? `= ${result}` : '—'}
        </div>
      </div>

      {/* all results table */}
      {allResults.length > 0 && (
        <div style={{ padding: '0 10px 10px', borderTop: '1px solid var(--border-subtle)', paddingTop: '8px' }}>
          <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginBottom: '6px', letterSpacing: '0.08em' }}>
            {UNITS[category].label.toUpperCase()} — {fromValue || '0'} {units.find(u => u.key === fromUnit)?.label} =
          </p>
          {allResults.filter(r => r.unit !== fromUnit).map(r => (
            <div key={r.unit} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{r.label}</span>
              <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-primary)' }}>{r.result}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
