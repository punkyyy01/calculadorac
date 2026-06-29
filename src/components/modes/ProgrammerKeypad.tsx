import React from 'react'
import Button from '../ui/Button'
import type { Base, WordSize } from '../../types/index'

interface Props {
  base: Base
  wordSize: WordSize
  onDigit: (d: string) => void
  onOp: (op: string) => void
  onEquals: () => void
  onClear: () => void
  onSetBase: (b: Base) => void
  onSetWordSize: (ws: WordSize) => void
}

const BASES: Base[] = ['BIN', 'OCT', 'DEC', 'HEX']
const SIZES: WordSize[] = [8, 16, 32, 64]
const HEX_DIGITS = ['A', 'B', 'C', 'D', 'E', 'F']

function isDigitEnabled(d: string, base: Base): boolean {
  const radix = { BIN: 2, OCT: 8, DEC: 10, HEX: 16 }[base]
  const val = parseInt(d, 16)
  return val < radix
}

export default function ProgrammerKeypad({ base, wordSize, onDigit, onOp, onEquals, onClear, onSetBase, onSetWordSize }: Props) {
  const pill = (active: boolean) => ({
    padding: '3px 10px',
    borderRadius: '20px',
    fontSize: '0.7rem',
    fontWeight: 700,
    background: active ? 'var(--btn-equals)' : 'var(--btn-operator)',
    color: active ? 'var(--text-equals)' : 'var(--text-secondary)',
    border: 'none',
    cursor: 'pointer',
  } as React.CSSProperties)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', padding: '8px', flex: 1 }}>
      {/* base selector */}
      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
        {BASES.map(b => <button key={b} style={pill(b === base)} onClick={() => onSetBase(b)}>{b}</button>)}
      </div>

      {/* word size */}
      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
        {SIZES.map(s => <button key={s} style={pill(s === wordSize)} onClick={() => onSetWordSize(s)}>{s}</button>)}
      </div>

      {/* bitwise ops */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '4px' }}>
        {['AND', 'OR', 'XOR', 'NOT', '<<', '>>'].map(op => (
          <Button key={op} label={op} variant="function" onClick={() => onOp(op === '<<' ? 'LSHIFT' : op === '>>' ? 'RSHIFT' : op)} />
        ))}
      </div>

      {/* hex row */}
      {base === 'HEX' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '4px' }}>
          {HEX_DIGITS.map(d => <Button key={d} label={d} variant="function" onClick={() => onDigit(d)} />)}
        </div>
      )}

      {/* main keypad */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '5px', flex: 1 }}>
        {['7', '8', '9'].map(d => <Button key={d} label={d} onClick={() => onDigit(d)} disabled={!isDigitEnabled(d, base)} />)}
        <Button label="AC" variant="danger" onClick={onClear} />

        {['4', '5', '6'].map(d => <Button key={d} label={d} onClick={() => onDigit(d)} disabled={!isDigitEnabled(d, base)} />)}
        <Button label="⌫" variant="danger" onClick={() => {/* handled externally */}} />

        {['1', '2', '3'].map(d => <Button key={d} label={d} onClick={() => onDigit(d)} disabled={!isDigitEnabled(d, base)} />)}
        <button
          onClick={onEquals}
          style={{
            gridRow: 'span 2',
            background: 'var(--btn-equals)',
            color: 'var(--text-equals)',
            border: 'none',
            borderRadius: 'var(--radius-btn)',
            fontSize: '1.6rem',
            fontWeight: 700,
            cursor: 'pointer',
            transition: 'filter var(--t-fast)',
          }}
          onMouseEnter={e => (e.currentTarget.style.filter = 'brightness(1.15)')}
          onMouseLeave={e => (e.currentTarget.style.filter = '')}
        >=</button>

        <Button label="+/−" onClick={() => {}} />
        <Button label="0" onClick={() => onDigit('0')} disabled={!isDigitEnabled('0', base)} />
        <Button label="." onClick={() => {}} disabled />
      </div>
    </div>
  )
}
