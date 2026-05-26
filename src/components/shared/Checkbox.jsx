import { useId } from 'react';
import Icon from './Icon';

export default function Checkbox({ label, checked, onChange, ...props }) {
  const id = useId();
  return (
    <label className="checkbox" htmlFor={id}>
      <div className={`checkbox-box ${checked ? 'checkbox-checked' : ''}`}>
        {checked && <Icon name="check" size={12} strokeWidth={3} />}
      </div>
      <input
        id={id}
        type="checkbox"
        className="checkbox-input"
        checked={checked}
        onChange={onChange}
        {...props}
      />
      {label && <span className="checkbox-label">{label}</span>}
    </label>
  );
}
