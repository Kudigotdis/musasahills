import Icon from './Icon';

const iconMap = {
  info: 'info',
  warning: 'alert-triangle',
  error: 'alert-circle',
  success: 'check-circle'
};

export default function AlertBox({ variant = 'info', title, children }) {
  return (
    <div className={`alert-box alert-${variant}`}>
      <Icon name={iconMap[variant] || 'info'} size={18} className="alert-icon" />
      <div>
        {title && <strong className="alert-title">{title}</strong>}
        <div className="alert-text">{children}</div>
      </div>
    </div>
  );
}
