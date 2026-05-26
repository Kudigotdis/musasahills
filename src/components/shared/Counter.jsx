import Icon from './Icon';

export default function Counter({ value, onChange, min = 0, max = 99, label }) {
  return (
    <div className="counter">
      {label && <span className="counter-label">{label}</span>}
      <div className="counter-controls">
        <button
          className="counter-btn"
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label="Decrease"
        >
          <Icon name="minus" size={14} />
        </button>
        <span className="counter-value">{value}</span>
        <button
          className="counter-btn"
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label="Increase"
        >
          <Icon name="plus" size={14} />
        </button>
      </div>
    </div>
  );
}
