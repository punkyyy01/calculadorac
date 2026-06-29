export type Mode = 'scientific' | 'programmer' | 'conversion'
export type AngleUnit = 'DEG' | 'RAD'
export type Base = 'BIN' | 'OCT' | 'DEC' | 'HEX'
export type WordSize = 8 | 16 | 32 | 64

export type ConversionCategory =
  | 'length' | 'mass' | 'temperature'
  | 'area' | 'volume' | 'speed' | 'time'

export interface HistoryEntry {
  id: string
  expression: string
  result: string
  mode: Mode
  timestamp: number
}

export interface CalculatorState {
  expression: string
  display: string
  memory: number
  hasMemory: boolean
  angleUnit: AngleUnit
  isSecond: boolean
  isError: boolean
  justEvaled: boolean
}

export interface ProgrammerState {
  value: bigint
  base: Base
  wordSize: WordSize
  pendingOp: string | null
  operand: bigint | null
}

export interface ConversionState {
  category: ConversionCategory
  fromUnit: string
  toUnit: string
  fromValue: string
}

export interface ElectronAPI {
  history: {
    getAll: () => Promise<HistoryEntry[]>
    add: (entry: HistoryEntry) => Promise<void>
    clear: () => Promise<void>
    remove: (id: string) => Promise<void>
  }
  theme: {
    get: () => Promise<'dark' | 'light'>
    set: (theme: 'dark' | 'light') => Promise<void>
  }
  window: {
    minimize: () => void
    maximize: () => void
    close: () => void
  }
}

declare global {
  interface Window {
    electronAPI: ElectronAPI
  }
}
