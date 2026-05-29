import Display from './Display'
import Keypad from './Keypad'
import { useCalculator } from '../hooks/useCalculator'

const Calculator = () => {
  const calc = useCalculator()
  return (
    <div className="calculator">
      <div className="calc-brand">
        <span className="brand-name">CASIO</span>
        <span className="brand-model">fx-82MS</span>
      </div>
      <Display value={calc.display} op={calc.activeOp} />
      <Keypad
        onDigit={calc.pressDigit}
        onDot={calc.pressDot}
        onOp={calc.pressOp}
        onEquals={calc.pressEquals}
        onToggleSign={calc.pressToggleSign}
        onClear={calc.pressClear}
        activeOp={calc.activeOp}
      />
    </div>
  )
}

export default Calculator
