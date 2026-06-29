import React from 'react'
import type { AngleUnit, Base, Mode } from '../types/index'
import { toBin, toHex, toOct, toDec } from '../hooks/useProgrammer'
import type { WordSize } from '../types/index'

interface DisplayProps {
  expression: string
  result: string
  isError: boolean
  angleUnit: AngleUnit
  hasMemory: boolean
  mode: Mode
  programmerValue?: bigint
  programmerBase?: Base
  programmerWordSize?: WordSize
}

export default function Display({
  expression, result, isError, angleUnit, hasMemory, mode,
  programmerValue = 0n, programmerBase = 'DEC', programmerWordSize = 64
}: DisplayProps) {
  const fontSize = result.length >= 16 ? '1.4rem' : result.length >= 12 ? '1.8rem' : '2.5rem'

  const bases: Base[] = ['BIN', 'OCT', 'HEX', 'DEC']
  const baseValues: Record<Base, string> = {
    BIN: toBin(programmerValue, programmerWordSize),
    OCT: toOct(programmerValue, programmerWordSize),
    HEX: toHex(programmerValue, programmerWordSize),
    DEC: toDec(programmerValue, programmerWordSize),
  }

  return (
    <div style={{
      background: 'var(--bg-display)',
      padding: '12px 16px 14px',
      borderBottom: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      gap: '2px',
      minHeight: mode === 'programmer' ? '160px' : '120px',
    }}>
      {/* drag region strip */}
      <div style={{ height: '8px', WebkitAppRegion: 'drag' } as React.CSSProperties} />

      {/* badges row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', minHeight: '18px' }}>
        <span style={{ color: 'var(--text-accent)', fontSize: '0.7rem', fontWeight: 700, visibility: hasMemory ? 'visible' : 'hidden' }}>M</span>
        <div style={{ display: 'flex', gap: '6px' }}>
          {mode === 'scientific' && (
            <span style={{ fontSize: '0.65rem', padding: '2px 6px', background: 'var(--bg-panel)', borderRadius: '4px', color: 'var(--text-secondary)' }}>
              {angleUnit}
            </span>
          )}
          {mode === 'programmer' && (
            <span style={{ fontSize: '0.65rem', padding: '2px 6px', background: 'var(--btn-equals)', borderRadius: '4px', color: 'var(--text-equals)', fontWeight: 700 }}>
              {programmerBase}
            </span>
          )}
        </div>
      </div>

      {/* expression */}
      <div className="mono" style={{
        color: 'var(--text-expression)',
        fontSize: '0.8rem',
        textAlign: 'right',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        minHeight: '18px',
      }}>
        {expression}
      </div>

      {/* result */}
      <div className="mono" style={{
        fontSize,
        textAlign: 'right',
        color: isError ? 'var(--text-error)' : 'var(--text-primary)',
        fontWeight: 500,
        lineHeight: 1.1,
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
      }}>
        {result || '0'}
      </div>

      {/* programmer multi-base display */}
      {mode === 'programmer' && (
        <div style={{ marginTop: '8px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3px 12px' }}>
          {bases.map(b => (
            <div key={b} style={{ display: 'flex', gap: '6px', alignItems: 'baseline' }}>
              <span style={{
                fontSize: '0.6rem', fontWeight: 700, width: '24px', flexShrink: 0,
                color: b === programmerBase ? 'var(--text-accent)' : 'var(--text-secondary)',
              }}>{b}</span>
              <span className="mono" style={{
                fontSize: '0.7rem',
                color: b === programmerBase ? 'var(--text-primary)' : 'var(--text-secondary)',
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>{baseValues[b]}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
