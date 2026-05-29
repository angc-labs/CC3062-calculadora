import Button from './Button'

interface KeypadProps {
  onDigit: (d: string) => void
  onDot: () => void
  onOp: (op: '+' | '-' | '*' | '/' | '%') => void
  onEquals: () => void
  onToggleSign: () => void
  onClear: () => void
  activeOp: string | null
}

const Keypad = ({ onDigit, onDot, onOp, onEquals, onToggleSign, onClear }: KeypadProps) => (
  <div className="keypad">
    <Button label="AC" onClick={onClear} variant="clear" data-testid="btn-clear" />
    <Button label="+/-" onClick={onToggleSign} variant="special" data-testid="btn-toggle-sign" />
    <Button label="%" onClick={() => onOp('%')} variant="op" data-testid="btn-mod" />
    <Button label="÷" onClick={() => onOp('/')} variant="op" data-testid="btn-div" />
    {['7','8','9'].map(d => <Button key={d} label={d} onClick={() => onDigit(d)} data-testid={`btn-${d}`} />)}
    <Button label="×" onClick={() => onOp('*')} variant="op" data-testid="btn-mul" />
    {['4','5','6'].map(d => <Button key={d} label={d} onClick={() => onDigit(d)} data-testid={`btn-${d}`} />)}
    <Button label="−" onClick={() => onOp('-')} variant="op" data-testid="btn-sub" />
    {['1','2','3'].map(d => <Button key={d} label={d} onClick={() => onDigit(d)} data-testid={`btn-${d}`} />)}
    <Button label="+" onClick={() => onOp('+')} variant="op" data-testid="btn-add" />
    <Button label="0" onClick={() => onDigit('0')} data-testid="btn-0" />
    <Button label="." onClick={onDot} variant="special" data-testid="btn-dot" />
    <Button label="=" onClick={onEquals} variant="equals" data-testid="btn-equals" />
  </div>
)

export default Keypad
