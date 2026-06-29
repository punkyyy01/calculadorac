import { useReducer, useCallback } from 'react'
import type { ProgrammerState, Base, WordSize } from '../types/index'

const MASKS: Record<WordSize, bigint> = {
  8:  (1n << 8n)  - 1n,
  16: (1n << 16n) - 1n,
  32: (1n << 32n) - 1n,
  64: (1n << 64n) - 1n,
}

function mask(v: bigint, ws: WordSize): bigint {
  return v & MASKS[ws]
}

const INITIAL: ProgrammerState = {
  value: 0n,
  base: 'DEC',
  wordSize: 64,
  pendingOp: null,
  operand: null,
}

type PAction =
  | { type: 'DIGIT'; digit: string }
  | { type: 'OP'; op: string }
  | { type: 'EQUALS' }
  | { type: 'CLEAR' }
  | { type: 'BASE'; base: Base }
  | { type: 'WORD_SIZE'; size: WordSize }
  | { type: 'RESTORE'; value: bigint }

function reducer(state: ProgrammerState, action: PAction): ProgrammerState {
  switch (action.type) {
    case 'DIGIT': {
      const radix = baseRadix(state.base)
      const digitVal = parseInt(action.digit, 16)
      if (isNaN(digitVal) || digitVal >= radix) return state
      const newVal = mask(state.value * BigInt(radix) + BigInt(digitVal), state.wordSize)
      return { ...state, value: newVal }
    }
    case 'OP':
      if (action.op === 'NOT') {
        return { ...state, value: mask(~state.value, state.wordSize) }
      }
      return { ...state, pendingOp: action.op, operand: state.value, value: 0n }
    case 'EQUALS': {
      if (!state.pendingOp || state.operand === null) return state
      const a = state.operand
      const b = state.value
      let result: bigint
      switch (state.pendingOp) {
        case 'AND':    result = a & b; break
        case 'OR':     result = a | b; break
        case 'XOR':    result = a ^ b; break
        case 'LSHIFT': result = a << b; break
        case 'RSHIFT': result = a >> b; break
        default:       result = b
      }
      return { ...state, value: mask(result, state.wordSize), pendingOp: null, operand: null }
    }
    case 'CLEAR':
      return INITIAL
    case 'BASE':
      return { ...state, base: action.base }
    case 'WORD_SIZE':
      return { ...state, wordSize: action.size, value: mask(state.value, action.size) }
    case 'RESTORE':
      return { ...state, value: mask(action.value, state.wordSize), pendingOp: null, operand: null }
    default:
      return state
  }
}

function baseRadix(base: Base): number {
  return { BIN: 2, OCT: 8, DEC: 10, HEX: 16 }[base]
}

export function toBin(v: bigint, ws: WordSize): string {
  const s = (mask(v, ws)).toString(2).padStart(ws, '0')
  return s.replace(/(.{4})/g, '$1 ').trim()
}
export function toHex(v: bigint, ws: WordSize): string {
  return mask(v, ws).toString(16).toUpperCase()
}
export function toOct(v: bigint, ws: WordSize): string {
  return mask(v, ws).toString(8)
}
export function toDec(v: bigint, ws: WordSize): string {
  return mask(v, ws).toString(10)
}

export function useProgrammer() {
  const [state, dispatch] = useReducer(reducer, INITIAL)

  return {
    state,
    pressDigit: useCallback((d: string) => dispatch({ type: 'DIGIT', digit: d }), []),
    pressOp: useCallback((op: string) => dispatch({ type: 'OP', op }), []),
    pressEquals: useCallback(() => dispatch({ type: 'EQUALS' }), []),
    pressClear: useCallback(() => dispatch({ type: 'CLEAR' }), []),
    restore: useCallback((value: bigint) => dispatch({ type: 'RESTORE', value }), []),
    setBase: useCallback((base: Base) => dispatch({ type: 'BASE', base }), []),
    setWordSize: useCallback((size: WordSize) => dispatch({ type: 'WORD_SIZE', size }), []),
    display: {
      BIN: toBin(state.value, state.wordSize),
      OCT: toOct(state.value, state.wordSize),
      DEC: toDec(state.value, state.wordSize),
      HEX: toHex(state.value, state.wordSize),
    }
  }
}
