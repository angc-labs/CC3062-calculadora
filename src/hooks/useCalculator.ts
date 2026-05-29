import { useState } from 'react'

const MAX_DIGITS = 9
const MAX_VALUE = 999999999
type Op = '+' | '-' | '*' | '/' | '%' | null

interface CalcState {
  display: string
  prev: number | null
  op: Op
  fresh: boolean
}

const clamp = (n: number): string => {
  if (n < 0) return 'ERROR'
  if (n > MAX_VALUE) return 'ERROR'
  const s = parseFloat(n.toPrecision(MAX_DIGITS)).toString()
  return s.length > MAX_DIGITS ? parseFloat(n.toPrecision(MAX_DIGITS - 1)).toString() : s
}

const compute = (a: number, b: number, op: Op): number => {
  if (op === '+') return a + b
  if (op === '-') return a - b
  if (op === '*') return a * b
  if (op === '/') return b === 0 ? -1 : a / b
  if (op === '%') return a % b
  return b
}

export const useCalculator = () => {
  const [state, setState] = useState<CalcState>({
    display: '0', prev: null, op: null, fresh: false,
  })

  const pressDigit = (d: string) => setState(s => {
    if (s.display === 'ERROR') return s
    const cur = s.fresh ? '' : s.display === '0' ? '' : s.display
    if (cur.replace('.', '').replace('-', '').length >= MAX_DIGITS) return { ...s, fresh: false }
    const next = cur + d || d
    return { ...s, display: next || '0', fresh: false }
  })

  const pressDot = () => setState(s => {
    if (s.display === 'ERROR') return s
    const cur = s.fresh ? '0' : s.display
    if (cur.includes('.')) return s
    if (cur.replace('-', '').length >= MAX_DIGITS) return s
    return { ...s, display: cur + '.', fresh: false }
  })

  const pressOp = (op: Op) => setState(s => {
    if (s.display === 'ERROR') return { display: '0', prev: null, op, fresh: true }
    const cur = parseFloat(s.display)
    if (s.prev !== null && s.op && !s.fresh) {
      const result = compute(s.prev, cur, s.op)
      const shown = clamp(result)
      return { display: shown, prev: shown === 'ERROR' ? null : result, op, fresh: true }
    }
    return { ...s, prev: cur, op, fresh: true }
  })

  const pressEquals = () => setState(s => {
    if (s.prev === null || !s.op || s.fresh) return s
    const cur = parseFloat(s.display)
    const result = compute(s.prev, cur, s.op)
    return { display: clamp(result), prev: null, op: null, fresh: true }
  })

  const pressToggleSign = () => setState(s => {
    if (s.display === 'ERROR' || s.display === '0') return s
    if (s.display.startsWith('-')) {
      return { ...s, display: s.display.slice(1) }
    }
    if (s.display.replace('.', '').length >= MAX_DIGITS) return s
    return { ...s, display: '-' + s.display }
  })

  const pressClear = () => setState({ display: '0', prev: null, op: null, fresh: false })

  return {
    display: state.display,
    activeOp: state.op,
    pressDigit,
    pressDot,
    pressOp,
    pressEquals,
    pressToggleSign,
    pressClear,
  }
}
