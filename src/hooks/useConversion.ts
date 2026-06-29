import { useState, useCallback } from 'react'
import type { ConversionCategory, ConversionState } from '../types/index'

interface UnitDef {
  key: string
  label: string
  toBase: (v: number) => number
  fromBase: (v: number) => number
}

const UNITS: Record<ConversionCategory, { label: string; units: UnitDef[] }> = {
  length: {
    label: 'Longitud',
    units: [
      { key: 'm',   label: 'Metro (m)',        toBase: v => v,            fromBase: v => v },
      { key: 'km',  label: 'Kilómetro (km)',   toBase: v => v * 1000,     fromBase: v => v / 1000 },
      { key: 'cm',  label: 'Centímetro (cm)',  toBase: v => v / 100,      fromBase: v => v * 100 },
      { key: 'mm',  label: 'Milímetro (mm)',   toBase: v => v / 1000,     fromBase: v => v * 1000 },
      { key: 'in',  label: 'Pulgada (in)',     toBase: v => v * 0.0254,   fromBase: v => v / 0.0254 },
      { key: 'ft',  label: 'Pie (ft)',         toBase: v => v * 0.3048,   fromBase: v => v / 0.3048 },
      { key: 'yd',  label: 'Yarda (yd)',       toBase: v => v * 0.9144,   fromBase: v => v / 0.9144 },
      { key: 'mi',  label: 'Milla (mi)',       toBase: v => v * 1609.34,  fromBase: v => v / 1609.34 },
      { key: 'nmi', label: 'Milla náutica',    toBase: v => v * 1852,     fromBase: v => v / 1852 },
    ]
  },
  mass: {
    label: 'Masa',
    units: [
      { key: 'kg', label: 'Kilogramo (kg)', toBase: v => v,              fromBase: v => v },
      { key: 'g',  label: 'Gramo (g)',      toBase: v => v / 1000,       fromBase: v => v * 1000 },
      { key: 'mg', label: 'Miligramo (mg)', toBase: v => v / 1e6,        fromBase: v => v * 1e6 },
      { key: 'lb', label: 'Libra (lb)',     toBase: v => v * 0.453592,   fromBase: v => v / 0.453592 },
      { key: 'oz', label: 'Onza (oz)',      toBase: v => v * 0.0283495,  fromBase: v => v / 0.0283495 },
      { key: 't',  label: 'Tonelada (t)',   toBase: v => v * 1000,       fromBase: v => v / 1000 },
    ]
  },
  temperature: {
    label: 'Temperatura',
    units: [
      { key: 'c', label: '°Celsius',    toBase: v => v,               fromBase: v => v },
      { key: 'f', label: '°Fahrenheit', toBase: v => (v - 32) * 5/9, fromBase: v => v * 9/5 + 32 },
      { key: 'k', label: 'Kelvin',      toBase: v => v - 273.15,      fromBase: v => v + 273.15 },
    ]
  },
  area: {
    label: 'Área',
    units: [
      { key: 'm2',  label: 'm²',       toBase: v => v,             fromBase: v => v },
      { key: 'km2', label: 'km²',      toBase: v => v * 1e6,       fromBase: v => v / 1e6 },
      { key: 'cm2', label: 'cm²',      toBase: v => v / 1e4,       fromBase: v => v * 1e4 },
      { key: 'ft2', label: 'ft²',      toBase: v => v * 0.092903,  fromBase: v => v / 0.092903 },
      { key: 'ac',  label: 'Acre',     toBase: v => v * 4046.86,   fromBase: v => v / 4046.86 },
      { key: 'ha',  label: 'Hectárea', toBase: v => v * 1e4,       fromBase: v => v / 1e4 },
    ]
  },
  volume: {
    label: 'Volumen',
    units: [
      { key: 'l',    label: 'Litro (L)',   toBase: v => v,              fromBase: v => v },
      { key: 'ml',   label: 'Mililitro',   toBase: v => v / 1000,       fromBase: v => v * 1000 },
      { key: 'm3',   label: 'm³',          toBase: v => v * 1000,       fromBase: v => v / 1000 },
      { key: 'gal',  label: 'Galón (US)',  toBase: v => v * 3.78541,    fromBase: v => v / 3.78541 },
      { key: 'qt',   label: 'Cuarto',      toBase: v => v * 0.946353,   fromBase: v => v / 0.946353 },
      { key: 'floz', label: 'fl oz',       toBase: v => v * 0.0295735,  fromBase: v => v / 0.0295735 },
    ]
  },
  speed: {
    label: 'Velocidad',
    units: [
      { key: 'ms',   label: 'm/s',   toBase: v => v,             fromBase: v => v },
      { key: 'kmh',  label: 'km/h',  toBase: v => v / 3.6,       fromBase: v => v * 3.6 },
      { key: 'mph',  label: 'mph',   toBase: v => v * 0.44704,   fromBase: v => v / 0.44704 },
      { key: 'kn',   label: 'Nudos', toBase: v => v * 0.514444,  fromBase: v => v / 0.514444 },
      { key: 'mach', label: 'Mach',  toBase: v => v * 340.29,    fromBase: v => v / 340.29 },
    ]
  },
  time: {
    label: 'Tiempo',
    units: [
      { key: 's',   label: 'Segundo',   toBase: v => v,            fromBase: v => v },
      { key: 'min', label: 'Minuto',    toBase: v => v * 60,       fromBase: v => v / 60 },
      { key: 'h',   label: 'Hora',      toBase: v => v * 3600,     fromBase: v => v / 3600 },
      { key: 'd',   label: 'Día',       toBase: v => v * 86400,    fromBase: v => v / 86400 },
      { key: 'wk',  label: 'Semana',    toBase: v => v * 604800,   fromBase: v => v / 604800 },
      { key: 'mo',  label: 'Mes (30d)', toBase: v => v * 2592000,  fromBase: v => v / 2592000 },
      { key: 'yr',  label: 'Año',       toBase: v => v * 31536000, fromBase: v => v / 31536000 },
    ]
  }
}

export { UNITS }

function doConvert(value: number, fromKey: string, toKey: string, category: ConversionCategory): number {
  const cat = UNITS[category]
  const from = cat.units.find(u => u.key === fromKey)
  const to = cat.units.find(u => u.key === toKey)
  if (!from || !to) return NaN
  return to.fromBase(from.toBase(value))
}

function fmt(n: number): string {
  if (!isFinite(n) || isNaN(n)) return '—'
  if (Math.abs(n) < 1e-10 && n !== 0) return n.toExponential(6)
  return parseFloat(n.toPrecision(10)).toString()
}

export function useConversion() {
  const [state, setState] = useState<ConversionState>({
    category: 'length',
    fromUnit: 'm',
    toUnit: 'km',
    fromValue: '',
  })

  const setCategory = useCallback((category: ConversionCategory) => {
    const firstUnit = UNITS[category].units[0].key
    const secondUnit = UNITS[category].units[1]?.key ?? firstUnit
    setState({ category, fromUnit: firstUnit, toUnit: secondUnit, fromValue: '' })
  }, [])

  const setFromUnit = useCallback((fromUnit: string) => setState(s => ({ ...s, fromUnit })), [])
  const setToUnit = useCallback((toUnit: string) => setState(s => ({ ...s, toUnit })), [])
  const setFromValue = useCallback((fromValue: string) => setState(s => ({ ...s, fromValue })), [])
  const swap = useCallback(() => setState(s => ({ ...s, fromUnit: s.toUnit, toUnit: s.fromUnit })), [])

  const convert = useCallback((value: string, from: string, to: string, category: ConversionCategory): string => {
    const n = parseFloat(value)
    if (isNaN(n)) return ''
    return fmt(doConvert(n, from, to, category))
  }, [])

  const getAllResults = useCallback((value: string, from: string, category: ConversionCategory) => {
    const n = parseFloat(value)
    if (isNaN(n)) return []
    return UNITS[category].units.map(u => ({
      unit: u.key,
      label: u.label,
      result: fmt(doConvert(n, from, u.key, category)),
    }))
  }, [])

  return { state, setCategory, setFromUnit, setToUnit, setFromValue, swap, convert, getAllResults }
}
