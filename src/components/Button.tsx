interface ButtonProps {
  label: string
  onClick: () => void
  variant?: 'digit' | 'op' | 'clear' | 'equals' | 'special'
  'data-testid'?: string
}

const Button = ({ label, onClick, variant = 'digit', 'data-testid': testId }: ButtonProps) => (
  <button
    className={`calc-btn calc-btn--${variant}`}
    onClick={onClick}
    data-testid={testId}
    aria-label={label}
  >
    {label}
  </button>
)

export default Button
