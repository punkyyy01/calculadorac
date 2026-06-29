import React, { useState, useEffect, useCallback } from 'react'
import './styles/globals.css'
import type { Mode, HistoryEntry } from './types/index'
import { useCalculator } from './hooks/useCalculator'
import { useProgrammer } from './hooks/useProgrammer'
import { useConversion } from './hooks/useConversion'
import { useHistory } from './hooks/useHistory'
import TitleBar from './components/TitleBar'
import ModeSelector from './components/ModeSelector'
import Display from './components/Display'
import HistoryPanel from './components/HistoryPanel'
import ScientificKeypad from './components/modes/ScientificKeypad'
import ProgrammerKeypad from './components/modes/ProgrammerKeypad'
import ConversionPanel from './components/modes/ConversionPanel'

export default function App() {
  const [mode, setMode] = useState<Mode>('scientific')
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  const history = useHistory()

  const calc = useCalculator(useCallback((entry: HistoryEntry) => {
    history.addEntry(entry)
  }, [history.addEntry]))

  const prog = useProgrammer()
  const conv = useConversion()

  // load theme on mount
  useEffect(() => {
    window.electronAPI.theme.get().then(t => {
      setTheme(t)
      document.documentElement.setAttribute('data-theme', t)
    })
  }, [])

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    window.electronAPI.theme.set(next)
  }, [theme])

  // keyboard handler (scientific mode only; skips when focused on input)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT' || (e.target as HTMLElement).tagName === 'SELECT') return
      if (mode !== 'scientific') return

      const k = e.key
      if (k >= '0' && k <= '9') { e.preventDefault(); calc.pressDigit(k); return }
      if (k === '+' || k === '-' || k === '*' || k === '/') { e.preventDefault(); calc.pressOperator(k); return }
      if (k === 'Enter' || k === '=') { e.preventDefault(); calc.pressEquals(); return }
      if (k === 'Backspace') { e.preventDefault(); calc.pressBackspace(); return }
      if (k === 'Escape') { e.preventDefault(); calc.pressAC(); return }
      if (k === '.') { e.preventDefault(); calc.pressDecimal(); return }
      if (k === 's') { calc.pressAppend('sin('); return }
      if (k === 'c') { calc.pressAppend('cos('); return }
      if (k === 't') { calc.pressAppend('tan('); return }
      if (k === 'l') { calc.pressAppend('log10('); return }
      if (k === 'n') { calc.pressAppend('log('); return }
      if (k === 'p') { calc.pressAppend('pi'); return }
      if (k === 'e') { calc.pressAppend('e'); return }
      if (k === 'r') { calc.pressAppend('sqrt('); return }
      if (k === '!') { calc.pressAppend('!'); return }
      if (k === '(') { calc.pressAppend('('); return }
      if (k === ')') { calc.pressAppend(')'); return }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [mode, calc])

  const handleRestore = useCallback((entry: HistoryEntry) => {
    if (entry.mode === 'scientific') {
      setMode('scientific')
      calc.restore(entry.expression, entry.result)
    } else if (entry.mode === 'programmer') {
      setMode('programmer')
      try {
        const parsed = BigInt(entry.result)
        prog.restore(parsed)
      } catch {}
    } else if (entry.mode === 'conversion') {
      setMode('conversion')
    }
    setIsHistoryOpen(false)
  }, [calc, prog])

  // scientific display string
  const displayValue = calc.state.isError
    ? calc.state.display
    : (calc.state.justEvaled ? calc.state.display : (calc.state.display || '0'))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: 'var(--bg-app)', overflow: 'hidden', borderRadius: 'var(--radius-app)' }}>
      <TitleBar />
      <ModeSelector
        mode={mode}
        onMode={setMode}
        isHistoryOpen={isHistoryOpen}
        onToggleHistory={() => setIsHistoryOpen(h => !h)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <Display
        expression={calc.state.expression}
        result={mode === 'scientific' ? displayValue : prog.display[prog.state.base]}
        isError={calc.state.isError}
        angleUnit={calc.state.angleUnit}
        hasMemory={calc.state.hasMemory}
        mode={mode}
        programmerValue={prog.state.value}
        programmerBase={prog.state.base}
        programmerWordSize={prog.state.wordSize}
      />

      <div style={{ flex: 1, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {mode === 'scientific' && (
          <ScientificKeypad
            state={calc.state}
            onDigit={calc.pressDigit}
            onDecimal={calc.pressDecimal}
            onOperator={calc.pressOperator}
            onEquals={calc.pressEquals}
            onAC={calc.pressAC}
            onBackspace={calc.pressBackspace}
            onPlusMinus={calc.pressPlusMinus}
            onAppend={calc.pressAppend}
            onToggleAngle={calc.toggleAngleUnit}
            onToggleSecond={calc.toggleSecond}
            onMemoryClear={calc.pressMemoryClear}
            onMemoryRecall={calc.pressMemoryRecall}
            onMemoryAdd={calc.pressMemoryAdd}
            onMemorySub={calc.pressMemorySub}
          />
        )}

        {mode === 'programmer' && (
          <ProgrammerKeypad
            base={prog.state.base}
            wordSize={prog.state.wordSize}
            onDigit={prog.pressDigit}
            onOp={prog.pressOp}
            onEquals={prog.pressEquals}
            onClear={prog.pressClear}
            onSetBase={prog.setBase}
            onSetWordSize={prog.setWordSize}
          />
        )}

        {mode === 'conversion' && (
          <ConversionPanel
            state={conv.state}
            onSetCategory={conv.setCategory}
            onSetFromUnit={conv.setFromUnit}
            onSetToUnit={conv.setToUnit}
            onSetFromValue={conv.setFromValue}
            onSwap={conv.swap}
            convert={conv.convert}
            getAllResults={conv.getAllResults}
          />
        )}

        <HistoryPanel
          isOpen={isHistoryOpen}
          entries={history.entries}
          onRestore={handleRestore}
          onRemove={history.removeEntry}
          onClear={history.clearHistory}
        />
      </div>
    </div>
  )
}
