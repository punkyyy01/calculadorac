import React from 'react'
import Button from '../ui/Button'
import type { CalculatorState } from '../../types/index'

interface Props {
  state: CalculatorState
  onDigit: (d: string) => void
  onDecimal: () => void
  onOperator: (op: string) => void
  onEquals: () => void
  onAC: () => void
  onBackspace: () => void
  onPlusMinus: () => void
  onAppend: (text: string) => void
  onToggleAngle: () => void
  onToggleSecond: () => void
  onMemoryClear: () => void
  onMemoryRecall: () => void
  onMemoryAdd: () => void
  onMemorySub: () => void
}

export default function ScientificKeypad({
  state, onDigit, onDecimal, onOperator, onEquals, onAC, onBackspace,
  onPlusMinus, onAppend, onToggleAngle, onToggleSecond,
  onMemoryClear, onMemoryRecall, onMemoryAdd, onMemorySub
}: Props) {
  const { isSecond } = state

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '5px',
      padding: '8px',
      flex: 1,
      alignContent: 'start',
    }}>
      {/* Row 1: 2nd, sin, cos, tan */}
      <Button label="2nd" variant={isSecond ? 'active' : 'function'} onClick={onToggleSecond} />
      <Button label={isSecond ? 'sin⁻¹' : 'sin'} variant="function"
        onClick={() => onAppend(isSecond ? 'asin(' : 'sin(')} />
      <Button label={isSecond ? 'cos⁻¹' : 'cos'} variant="function"
        onClick={() => onAppend(isSecond ? 'acos(' : 'cos(')} />
      <Button label={isSecond ? 'tan⁻¹' : 'tan'} variant="function"
        onClick={() => onAppend(isSecond ? 'atan(' : 'tan(')} />

      {/* Row 2: DEG/RAD, log, ln, π */}
      <Button label={state.angleUnit} variant="function" onClick={onToggleAngle} />
      <Button label={isSecond ? '10ˣ' : 'log'} variant="function"
        onClick={() => onAppend(isSecond ? '10^(' : 'log10(')} />
      <Button label={isSecond ? 'eˣ' : 'ln'} variant="function"
        onClick={() => onAppend(isSecond ? 'e^(' : 'log(')} />
      <Button label="π" variant="function" onClick={() => onAppend('pi')} />

      {/* Row 3: x², x³, xʸ, √ */}
      <Button label="x²" variant="function" onClick={() => onAppend('^2')} />
      <Button label="x³" variant="function" onClick={() => onAppend('^3')} />
      <Button label="xʸ" variant="function" onClick={() => onAppend('^(')} />
      <Button label={isSecond ? 'ʸ√x' : '√'} variant="function"
        onClick={() => onAppend(isSecond ? 'nthRoot(' : 'sqrt(')} />

      {/* Row 4: memory */}
      <Button label="MC" variant="memory" onClick={onMemoryClear} />
      <Button label="MR" variant="memory" onClick={onMemoryRecall} />
      <Button label="M+" variant="memory" onClick={onMemoryAdd} />
      <Button label="M−" variant="memory" onClick={onMemorySub} />

      {/* Row 5: AC, (, ), ⌫ */}
      <Button label="AC" variant="danger" onClick={onAC} />
      <Button label="(" variant="operator" onClick={() => onAppend('(')} />
      <Button label=")" variant="operator" onClick={() => onAppend(')')} />
      <Button label="⌫" variant="danger" onClick={onBackspace} />

      {/* Row 6: %, ÷, ×, − */}
      <Button label="%" variant="operator" onClick={() => onAppend('/100')} />
      <Button label="÷" variant="operator" onClick={() => onOperator('/')} />
      <Button label="×" variant="operator" onClick={() => onOperator('*')} />
      <Button label="−" variant="operator" onClick={() => onOperator('-')} />

      {/* Row 7: 7 8 9 + */}
      <Button label="7" onClick={() => onDigit('7')} />
      <Button label="8" onClick={() => onDigit('8')} />
      <Button label="9" onClick={() => onDigit('9')} />
      <Button label="+" variant="operator" onClick={() => onOperator('+')} />

      {/* Row 8: 4 5 6 (= span 2 rows) */}
      <Button label="4" onClick={() => onDigit('4')} />
      <Button label="5" onClick={() => onDigit('5')} />
      <Button label="6" onClick={() => onDigit('6')} />
      {/* equals button — spans 2 rows via a wrapper trick */}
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
          transition: 'filter var(--t-fast), transform var(--t-fast)',
        }}
        onMouseEnter={e => (e.currentTarget.style.filter = 'brightness(1.15)')}
        onMouseLeave={e => (e.currentTarget.style.filter = '')}
        onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.95)')}
        onMouseUp={e => (e.currentTarget.style.transform = '')}
      >=</button>

      {/* Row 9: 1 2 3 */}
      <Button label="1" onClick={() => onDigit('1')} />
      <Button label="2" onClick={() => onDigit('2')} />
      <Button label="3" onClick={() => onDigit('3')} />

      {/* Row 10: +/- 0 . */}
      <Button label="+/−" onClick={onPlusMinus} />
      <Button label="0" onClick={() => onDigit('0')} />
      <Button label="." onClick={onDecimal} />
    </div>
  )
}
