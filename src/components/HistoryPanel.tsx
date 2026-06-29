import React, { useState } from 'react'
import type { HistoryEntry } from '../types/index'

interface HistoryPanelProps {
  isOpen: boolean
  entries: HistoryEntry[]
  onRestore: (e: HistoryEntry) => void
  onRemove: (id: string) => void
  onClear: () => void
}

function relativeTime(ts: number): string {
  const diff = Math.floor((Date.now() - ts) / 1000)
  if (diff < 60) return 'ahora'
  if (diff < 3600) return `hace ${Math.floor(diff / 60)} min`
  if (diff < 86400) return `hace ${Math.floor(diff / 3600)} h`
  return `hace ${Math.floor(diff / 86400)} d`
}

const MODE_LABEL: Record<string, string> = { scientific: 'SCI', programmer: 'PRG', conversion: 'CON' }
const MODE_COLOR: Record<string, string> = { scientific: '#3b82f6', programmer: '#10b981', conversion: '#f59e0b' }

export default function HistoryPanel({ isOpen, entries, onRestore, onRemove, onClear }: HistoryPanelProps) {
  const [confirmClear, setConfirmClear] = useState(false)

  return (
    <div style={{
      position: 'absolute',
      top: 0, right: 0,
      width: '280px',
      height: '100%',
      background: 'var(--bg-panel)',
      borderLeft: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
      transition: 'transform 300ms ease',
      zIndex: 10,
    }}>
      <div style={{ padding: '12px 12px 8px', borderBottom: '1px solid var(--border-subtle)', flexShrink: 0 }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '0.1em' }}>HISTORIAL</span>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '8px' }}>
        {entries.length === 0 && (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textAlign: 'center', marginTop: '24px' }}>Sin entradas</p>
        )}
        {entries.map(entry => (
          <div
            key={entry.id}
            onClick={() => onRestore(entry)}
            style={{
              padding: '8px 10px',
              borderRadius: '8px',
              marginBottom: '6px',
              background: 'var(--bg-panel-alt)',
              cursor: 'pointer',
              position: 'relative',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--btn-active-bg)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'var(--bg-panel-alt)')}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
              <span style={{
                fontSize: '0.6rem', fontWeight: 700, padding: '1px 6px',
                background: MODE_COLOR[entry.mode], color: '#fff', borderRadius: '4px',
              }}>
                {MODE_LABEL[entry.mode]}
              </span>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>{relativeTime(entry.timestamp)}</span>
              <button
                onClick={ev => { ev.stopPropagation(); onRemove(entry.id) }}
                style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.9rem', lineHeight: 1, padding: '0 2px' }}
              >×</button>
            </div>
            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-expression)', marginBottom: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {entry.expression}
            </div>
            <div className="mono" style={{ fontSize: '0.9rem', color: 'var(--text-primary)', textAlign: 'right' }}>
              = {entry.result}
            </div>
          </div>
        ))}
      </div>

      <div style={{ padding: '8px', borderTop: '1px solid var(--border-subtle)', flexShrink: 0 }}>
        {confirmClear ? (
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', alignSelf: 'center' }}>¿Borrar todo?</span>
            <button onClick={() => { onClear(); setConfirmClear(false) }} style={{ background: 'var(--btn-danger)', color: '#fff', border: 'none', borderRadius: '6px', padding: '4px 10px', cursor: 'pointer', fontSize: '0.75rem' }}>Sí</button>
            <button onClick={() => setConfirmClear(false)} style={{ background: 'var(--btn-active-bg)', color: 'var(--text-primary)', border: 'none', borderRadius: '6px', padding: '4px 10px', cursor: 'pointer', fontSize: '0.75rem' }}>No</button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmClear(true)}
            style={{ width: '100%', background: 'none', border: '1px solid var(--border-active)', color: 'var(--text-secondary)', borderRadius: '6px', padding: '6px', cursor: 'pointer', fontSize: '0.75rem' }}
          >
            Borrar todo
          </button>
        )}
      </div>
    </div>
  )
}
