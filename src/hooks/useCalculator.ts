import { useCallback, useReducer } from 'react'
import { create, all } from 'mathjs'
import { v4 as uuidv4 } from 'uuid'
import type { CalculatorState, AngleUnit, HistoryEntry } from '../types/index'

const math = create(all)

// Scope with deg-aware trig
const buildScope = (angleUnit: AngleUnit) => ({
  degToRad: (x: number) => x * Math.PI / 180,
  e: Math.E,
  pi: Math.PI,
  _angleUnit: angleUnit,
})

function prepExpr(expr: string, angleUnit: AngleUnit): string {
  if (angleUnit === 'DEG') {
    return expr
      .replace(/\bsin\(/g, 'sin(degToRad(')
      .replace(/\bcos\(/g, 'cos(degToRad(')
      .replace(/\btan\(/g, 'tan(degToRad(')
      .replace(/\basin\(/g, 'asin(')
      .replace(/\bacos\(/g, 'acos(')
      .replace(/\batan\(/g, 'atan(')
      // close extra parens added by degToRad wrapping — handled by counting
  }
  return expr
}

function balanceParens(expr: string): string {
  let open = 0
  for (const ch of expr) {
    if (ch === '(') open++
    else if (ch === ')') open--
  }
  return open > 0 ? expr + ')'.repeat(open) : expr
}

function formatResult(val: unknown): string {
  if (typeof val === 'number') {
    if (!isFinite(val)) return val > 0 ? 'Desbordamiento' : '-Desbordamiento'
    if (isNaN(val)) return 'No es un número'
    // avoid scientific notation up to 1e15
    if (Math.abs(val) < 1e15 && Math.abs(val) > 1e-10 || val === 0) {
      const s = parseFloat(val.toPrecision(10)).toString()
      return s
    }
    return val.toPrecision(10)
  }
  if (typeof val === 'bigint') return val.toString()
  return String(val)
}

const INITIAL: CalculatorState = {
  expression: '',
  display: '0',
  memory: 0,
  hasMemory: false,
  angleUnit: 'DEG',
  isSecond: false,
  isError: false,
  justEvaled: false,
}

type Action =
  | { type: 'DIGIT'; digit: string }
  | { type: 'DECIMAL' }
  | { type: 'OPERATOR'; op: string }
  | { type: 'EQUALS'; result: string; expression: string }
  | { type: 'AC' }
  | { type: 'BACKSPACE' }
  | { type: 'PLUS_MINUS' }
  | { type: 'APPEND'; text: string }
  | { type: 'SET_ERROR'; msg: string }
  | { type: 'TOGGLE_ANGLE' }
  | { type: 'TOGGLE_SECOND' }
  | { type: 'MEMORY_CLEAR' }
  | { type: 'MEMORY_RECALL' }
  | { type: 'MEMORY_ADD'; value: number }
  | { type: 'MEMORY_SUB'; value: number }
  | { type: 'RESTORE'; expression: string; display: string }

function reducer(state: CalculatorState, action: Action): CalculatorState {
  switch (action.type) {
    case 'DIGIT': {
      const expr = state.isError || state.justEvaled ? action.digit : state.expression + action.digit
      return { ...state, expression: expr, display: expr || '0', isError: false, justEvaled: false }
    }
    case 'DECIMAL': {
      // only add if no decimal in current number segment
      const parts = state.expression.split(/[\+\-\*\/\(\)]+/)
      const last = parts[parts.length - 1]
      if (last.includes('.')) return state
      const expr = (state.isError || state.justEvaled ? '0' : state.expression) + '.'
      return { ...state, expression: expr, display: expr, isError: false, justEvaled: false }
    }
    case 'OPERATOR': {
      if (state.isError) return state
      const expr = state.expression + action.op
      return { ...state, expression: expr, display: expr, justEvaled: false }
    }
    case 'EQUALS':
      return { ...state, expression: action.expression, display: action.result, isError: false, justEvaled: true }
    case 'AC':
      return { ...INITIAL, memory: state.memory, hasMemory: state.hasMemory, angleUnit: state.angleUnit }
    case 'BACKSPACE': {
      if (state.isError) return { ...state, expression: '', display: '0', isError: false }
      const expr = state.expression.slice(0, -1)
      return { ...state, expression: expr, display: expr || '0' }
    }
    case 'PLUS_MINUS': {
      if (state.expression.startsWith('-')) {
        const expr = state.expression.slice(1)
        return { ...state, expression: expr, display: expr || '0' }
      }
      const expr = '-' + state.expression
      return { ...state, expression: expr, display: expr }
    }
    case 'APPEND': {
      const base = state.isError || state.justEvaled ? '' : state.expression
      const expr = base + action.text
      return { ...state, expression: expr, display: expr, isError: false, justEvaled: false }
    }
    case 'SET_ERROR':
      return { ...state, display: action.msg, isError: true, justEvaled: false }
    case 'TOGGLE_ANGLE':
      return { ...state, angleUnit: state.angleUnit === 'DEG' ? 'RAD' : 'DEG' }
    case 'TOGGLE_SECOND':
      return { ...state, isSecond: !state.isSecond }
    case 'MEMORY_CLEAR':
      return { ...state, memory: 0, hasMemory: false }
    case 'MEMORY_RECALL': {
      const val = String(state.memory)
      const expr = (state.isError ? '' : state.expression) + val
      return { ...state, expression: expr, display: expr, isError: false }
    }
    case 'MEMORY_ADD':
      return { ...state, memory: state.memory + action.value, hasMemory: true }
    case 'MEMORY_SUB':
      return { ...state, memory: state.memory - action.value, hasMemory: true }
    case 'RESTORE':
      return { ...state, expression: action.expression, display: action.display, isError: false, justEvaled: true }
    default:
      return state
  }
}

export function useCalculator(onHistoryAdd: (e: HistoryEntry) => void) {
  const [state, dispatch] = useReducer(reducer, INITIAL)

  const evaluate = useCallback((expr: string, angleUnit: AngleUnit): string => {
    const balanced = balanceParens(expr)
    let prepared = prepExpr(balanced, angleUnit)

    // close extra degToRad parens
    if (angleUnit === 'DEG') {
      const extra = (prepared.match(/degToRad\(/g) || []).length
      prepared = prepared + ')'.repeat(extra)
    }

    const scope = buildScope(angleUnit)
    const result = math.evaluate(prepared, scope)
    const formatted = formatResult(result)

    if (formatted.startsWith('Error') || formatted === 'Desbordamiento' || formatted === 'No es un número') {
      return formatted
    }
    return formatted
  }, [])

  const pressEquals = useCallback(() => {
    if (!state.expression || state.isError) return
    try {
      const result = evaluate(state.expression, state.angleUnit)
      const entry: HistoryEntry = {
        id: uuidv4(),
        expression: state.expression,
        result,
        mode: 'scientific',
        timestamp: Date.now(),
      }
      onHistoryAdd(entry)
      dispatch({ type: 'EQUALS', result, expression: state.expression })
    } catch (err) {
      const msg = (err as Error).message || ''
      if (msg.includes('zero')) dispatch({ type: 'SET_ERROR', msg: 'Error: ÷ 0' })
      else if (msg.includes('factorial')) dispatch({ type: 'SET_ERROR', msg: 'Error: n! requiere entero ≥ 0' })
      else dispatch({ type: 'SET_ERROR', msg: 'Sintaxis inválida' })
    }
  }, [state.expression, state.isError, state.angleUnit, evaluate, onHistoryAdd])

  const getCurrentValue = (): number => {
    try {
      if (!state.expression) return 0
      const balanced = balanceParens(state.expression)
      const prepared = prepExpr(balanced, state.angleUnit)
      let finalExpr = prepared
      if (state.angleUnit === 'DEG') {
        const extra = (finalExpr.match(/degToRad\(/g) || []).length
        finalExpr = finalExpr + ')'.repeat(extra)
      }
      const result = math.evaluate(finalExpr, buildScope(state.angleUnit))
      return typeof result === 'number' ? result : 0
    } catch { return 0 }
  }

  return {
    state,
    pressDigit: (d: string) => dispatch({ type: 'DIGIT', digit: d }),
    pressDecimal: () => dispatch({ type: 'DECIMAL' }),
    pressOperator: (op: string) => dispatch({ type: 'OPERATOR', op }),
    pressEquals,
    pressAC: () => dispatch({ type: 'AC' }),
    pressBackspace: () => dispatch({ type: 'BACKSPACE' }),
    pressPlusMinus: () => dispatch({ type: 'PLUS_MINUS' }),
    pressAppend: (text: string) => dispatch({ type: 'APPEND', text }),
    toggleAngleUnit: () => dispatch({ type: 'TOGGLE_ANGLE' }),
    toggleSecond: () => dispatch({ type: 'TOGGLE_SECOND' }),
    pressMemoryClear: () => dispatch({ type: 'MEMORY_CLEAR' }),
    pressMemoryRecall: () => dispatch({ type: 'MEMORY_RECALL' }),
    pressMemoryAdd: () => dispatch({ type: 'MEMORY_ADD', value: getCurrentValue() }),
    pressMemorySub: () => dispatch({ type: 'MEMORY_SUB', value: getCurrentValue() }),
    restore: (expression: string, display: string) => dispatch({ type: 'RESTORE', expression, display }),
  }
}
