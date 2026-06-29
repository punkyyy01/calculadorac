import React from 'react'

export default function TitleBar() {
  const isMac = navigator.platform.startsWith('Mac')

  return (
    <div style={{
      height: '32px',
      background: 'var(--bg-app)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 12px',
      WebkitAppRegion: 'drag',
      flexShrink: 0,
      userSelect: 'none',
    } as React.CSSProperties}>
      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
        {isMac ? '' : 'CalcSci'}
      </span>

      {!isMac && (
        <div style={{ display: 'flex', gap: '2px', WebkitAppRegion: 'no-drag' } as React.CSSProperties}>
          {[
            { label: '─', action: 'minimize', color: '#9ca3af' },
            { label: '□', action: 'maximize', color: '#9ca3af' },
            { label: '×', action: 'close',    color: '#ef4444' },
          ].map(({ label, action, color }) => (
            <button
              key={action}
              onClick={() => (window.electronAPI.window as Record<string, () => void>)[action]?.()}
              style={{
                background: 'none',
                border: 'none',
                color,
                width: '28px',
                height: '28px',
                fontSize: action === 'close' ? '1rem' : '0.85rem',
                cursor: 'pointer',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--btn-active-bg)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'none')}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
