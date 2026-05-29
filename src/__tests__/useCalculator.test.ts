import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useCalculator } from '../hooks/useCalculator'

describe('useCalculator', () => {
  it('starts with display showing 0', () => {
    const { result } = renderHook(() => useCalculator())
    expect(result.current.display).toBe('0')
  })

  it('shows digit when pressed', () => {
    const { result } = renderHook(() => useCalculator())
    act(() => result.current.pressDigit('5'))
    expect(result.current.display).toBe('5')
  })

  it('concatenates digits to the right', () => {
    const { result } = renderHook(() => useCalculator())
    act(() => { result.current.pressDigit('4'); result.current.pressDigit('2') })
    expect(result.current.display).toBe('42')
  })

  it('limits display to 9 digits', () => {
    const { result } = renderHook(() => useCalculator())
    act(() => { for (let i = 0; i < 12; i++) result.current.pressDigit('1') })
    expect(result.current.display.length).toBeLessThanOrEqual(9)
  })

  it('clears display after operation and new digit', () => {
    const { result } = renderHook(() => useCalculator())
    act(() => {
      result.current.pressDigit('5')
      result.current.pressOp('+')
      result.current.pressDigit('3')
    })
    expect(result.current.display).toBe('3')
  })

  it('computes addition correctly', () => {
    const { result } = renderHook(() => useCalculator())
    act(() => {
      result.current.pressDigit('3')
      result.current.pressOp('+')
      result.current.pressDigit('4')
      result.current.pressEquals()
    })
    expect(result.current.display).toBe('7')
  })

  it('computes subtraction correctly', () => {
    const { result } = renderHook(() => useCalculator())
    act(() => {
      result.current.pressDigit('9')
      result.current.pressOp('-')
      result.current.pressDigit('3')
      result.current.pressEquals()
    })
    expect(result.current.display).toBe('6')
  })

  it('computes multiplication correctly', () => {
    const { result } = renderHook(() => useCalculator())
    act(() => {
      result.current.pressDigit('6')
      result.current.pressOp('*')
      result.current.pressDigit('7')
      result.current.pressEquals()
    })
    expect(result.current.display).toBe('42')
  })

  it('shows ERROR for negative results', () => {
    const { result } = renderHook(() => useCalculator())
    act(() => {
      result.current.pressDigit('3')
      result.current.pressOp('-')
      result.current.pressDigit('9')
      result.current.pressEquals()
    })
    expect(result.current.display).toBe('ERROR')
  })

  it('shows ERROR when result exceeds 999999999', () => {
    const { result } = renderHook(() => useCalculator())
    act(() => {
      '999999999'.split('').forEach(d => result.current.pressDigit(d))
      result.current.pressOp('+')
      result.current.pressDigit('1')
      result.current.pressEquals()
    })
    expect(result.current.display).toBe('ERROR')
  })

  it('resets with AC button', () => {
    const { result } = renderHook(() => useCalculator())
    act(() => { result.current.pressDigit('9'); result.current.pressClear() })
    expect(result.current.display).toBe('0')
  })

  it('handles decimal point input', () => {
    const { result } = renderHook(() => useCalculator())
    act(() => { result.current.pressDigit('3'); result.current.pressDot(); result.current.pressDigit('1') })
    expect(result.current.display).toBe('3.1')
  })

  it('ignores second decimal point', () => {
    const { result } = renderHook(() => useCalculator())
    act(() => {
      result.current.pressDigit('3')
      result.current.pressDot()
      result.current.pressDot()
      result.current.pressDigit('1')
    })
    expect(result.current.display).toBe('3.1')
  })

  it('computes division correctly', () => {
    const { result } = renderHook(() => useCalculator())
    act(() => {
      result.current.pressDigit('8')
      result.current.pressOp('/')
      result.current.pressDigit('2')
      result.current.pressEquals()
    })
    expect(result.current.display).toBe('4')
  })

  it('shows chained operation results', () => {
    const { result } = renderHook(() => useCalculator())
    act(() => {
      result.current.pressDigit('2')
      result.current.pressOp('+')
      result.current.pressDigit('3')
      result.current.pressOp('+')
    })
    expect(result.current.display).toBe('5')
  })

  it('toggles sign of displayed number', () => {
    const { result } = renderHook(() => useCalculator())
    act(() => { result.current.pressDigit('5'); result.current.pressToggleSign() })
    expect(result.current.display).toBe('-5')
  })

  it('truncates long division results to 9 chars', () => {
    const { result } = renderHook(() => useCalculator())
    act(() => {
      result.current.pressDigit('2')
      result.current.pressDigit('2')
      result.current.pressOp('/')
      result.current.pressDigit('7')
      result.current.pressEquals()
    })
    expect(result.current.display.replace('.', '').replace('-', '').length).toBeLessThanOrEqual(9)
  })

  it('computes modulo correctly', () => {
    const { result } = renderHook(() => useCalculator())
    act(() => {
      result.current.pressDigit('1')
      result.current.pressDigit('0')
      result.current.pressOp('%')
      result.current.pressDigit('3')
      result.current.pressEquals()
    })
    expect(result.current.display).toBe('1')
  })
})
