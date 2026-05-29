interface DisplayProps {
  value: string
  op?: string | null
}

const Display = ({ value, op = null }: DisplayProps) => (
  <div className="display-wrapper" aria-label="calculator display">
    <div className="display-inner">
      <div className="display-label">S-V·P·A·M.</div>
      <div className="display-value" data-testid="display">
        {value}{op ? ` ${op}` : ''}
      </div>
    </div>
  </div>
)

export default Display
