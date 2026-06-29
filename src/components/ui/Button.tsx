import React from 'react'

interface ButtonProps {
  label: React.ReactNode
  onClick: () => void
  variant?: 'number' | 'operator' | 'function' | 'memory' | 'equals' | 'danger' | 'active'
  span?: number
  disabled?: boolean
  className?: string
}

const BG: Record<string, string> = {
  number:   'var(--btn-number)',
  operator: 'var(--btn-operator)',
  function: 'var(--btn-function)',
  memory:   'var(--btn-memory)',
  equals:   'var(--btn-equals)',
  danger:   'rgba(220,38,38,0.25)',
  active:   'var(--btn-active-bg)',
}

const COLOR: Record<string, string> = {
  number:   'var(--text-primary)',
  operator: 'var(--text-accent)',
  function: '#93c5fd',
  memory:   '#a78bfa',
  equals:   'var(--text-equals)',
  danger:   '#fca5a5',
  active:   'var(--text-primary)',
}

export default function Button({ label, onClick, variant = 'number', span = 1, disabled, className }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={className}
      style={{
        gridColumn: span > 1 ? `span ${span}` : undefined,
        background: BG[variant] ?? BG.number,
        color: COLOR[variant] ?? COLOR.number,
        border: 'none',
        borderRadius: 'var(--radius-btn)',
        fontSize: variant === 'equals' ? '1.4rem' : '0.95rem',
        fontWeight: variant === 'equals' ? 700 : 500,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.3 : 1,
        transition: 'filter var(--t-fast), transform var(--t-fast)',
        pointerEvents: disabled ? 'none' : 'auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '44px',
      }}
      onMouseEnter={e => { if (!disabled) (e.currentTarget as HTMLButtonElement).style.filter = 'brightness(1.15)' }}
      onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.filter = '' }}
      onMouseDown={e => { if (!disabled) (e.currentTarget as HTMLButtonElement).style.transform = 'scale(0.95)' }}
      onMouseUp={e => { (e.currentTarget as HTMLButtonElement).style.transform = '' }}
    >
      {label}
    </button>
  )
}
