import { Children } from 'react';

export function WizardStep({ children }) {
  return children;
}

export default function Wizard({ steps, currentStep, onNext, onBack, labels }) {
  const total = steps.length;
  const step = steps[currentStep];

  return (
    <div className="wizard">
      <div className="wizard-steps">
        {steps.map((_, i) => (
          <div key={i} className={`wizard-dot ${i === currentStep ? 'wizard-dot-active' : ''} ${i < currentStep ? 'wizard-dot-done' : ''}`}>
            <span className="wizard-num">{i + 1}</span>
          </div>
        ))}
      </div>
      <div className="wizard-body">{step}</div>
      <div className="wizard-actions">
        {currentStep > 0 && (
          <button className="wizard-btn wizard-btn-back" onClick={onBack}>
            {labels?.back || 'Back'}
          </button>
        )}
        <button className="wizard-btn wizard-btn-next" onClick={onNext}>
          {currentStep < total - 1 ? (labels?.next || 'Next') : (labels?.finish || 'Finish')}
        </button>
      </div>
    </div>
  );
}
