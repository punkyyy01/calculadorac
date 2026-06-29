import React from 'react'
import type { Mode } from '../types/index'

interface ModeSelectorProps {
  mode: Mode
  onMode: (m: Mode) => void
  isHistoryOpen: boolean
  onToggleHistory: () => void
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

const MODES: { key: Mode; label: string }[] = [
  { key: 'scientific', label: 'Científico' },
  { key: 'programmer', label: 'Programador' },
  { key: 'conversion', label: 'Conversión' },
]

export default function ModeSelector({ mode, onMode, isHistoryOpen, onToggleHistory, theme, onToggleTheme }: ModeSelectorProps) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      background: 'var(--bg-panel)',
      borderBottom: '1px solid var(--border-subtle)',
      height: '40px',
      padding: '0 8px',
      gap: '4px',
      flexShrink: 0,
    }}>
      <div style={{ display: 'flex', flex: 1, gap: '2px' }}>
        {MODES.map(m => (
          <button
            key={m.key}
            onClick={() => onMode(m.key)}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: mode === m.key ? '2px solid var(--text-accent)' : '2px solid transparent',
              color: mode === m.key ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontSize: '0.75rem',
              fontWeight: mode === m.key ? 600 : 400,
              padding: '0 8px',
              height: '100%',
              cursor: 'pointer',
              transition: 'color var(--t-fast), border-color var(--t-fast)',
              whiteSpace: 'nowrap',
            }}
          >
            {m.label}
          </button>
        ))}
      </div>

      <button
        onClick={onToggleHistory}
        style={{
          background: isHistoryOpen ? 'var(--btn-active-bg)' : 'none',
          border: 'none',
          color: isHistoryOpen ? 'var(--text-accent)' : 'var(--text-secondary)',
          fontSize: '0.7rem',
          fontWeight: 600,
          padding: '4px 8px',
          borderRadius: '6px',
          cursor: 'pointer',
          letterSpacing: '0.05em',
        }}
      >
        HIST
      </button>

      <button
        onClick={onToggleTheme}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--text-secondary)',
          fontSize: '0.9rem',
          padding: '4px 6px',
          cursor: 'pointer',
          borderRadius: '6px',
        }}
      >
        {theme === 'dark' ? '☀' : '🌙'}
      </button>
    </div>
  )
}
