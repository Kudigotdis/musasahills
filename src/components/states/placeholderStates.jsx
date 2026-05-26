export function SettingsHubState() {
  return (
    <section className="screen">
      <h2>Settings Hub</h2>
      <p style={{ color: '#5a6c5f', marginTop: 8 }}>Property config, staff accounts, pricing rules, audit trail, and system settings. Managed from the Settings page.</p>
    </section>
  );
}

export function AdminGapState() {
  return (
    <section className="screen">
      <h2>Settings — Admin Gap</h2>
      <div style={{ border: '1px solid var(--color-text-warning)', borderRadius: 8, padding: 12, background: 'var(--color-background-warning)', marginTop: 12 }}>
        <p><strong>Pending admin configurations:</strong></p>
        <ul style={{ marginTop: 6, paddingLeft: 16 }}>
          <li>Room type additions</li>
          <li>Staff permission overrides</li>
          <li>Tax rate adjustments</li>
        </ul>
      </div>
    </section>
  );
}

export function OperationsGapState() {
  return (
    <section className="screen">
      <h2>Operations Gap Set</h2>
      <p style={{ color: '#5a6c5f', marginTop: 8 }}>Shift handover logs, incident reports, and daily ops summary. These features bridge admin and front-desk workflows.</p>
    </section>
  );
}

export function MissingFoundationState() {
  return (
    <section className="screen">
      <h2>Foundation</h2>
      <p style={{ color: '#5a6c5f', marginTop: 8 }}>Core data integrity checks, backup verification, and system health monitoring.</p>
    </section>
  );
}

export function FinanceExportState() {
  return (
    <section className="screen">
      <h2>Finance & Exports</h2>
      <div className="analytics-section">
        <div className="rev-card"><span className="rev-label">CSV export</span><span className="rev-value">Revenue, Tax, Charges</span></div>
        <div className="rev-card"><span className="rev-label">PDF invoicing</span><span className="rev-value">Per booking / bulk</span></div>
        <div className="rev-card"><span className="rev-label">Z-report archive</span><span className="rev-value">Night audit logs</span></div>
      </div>
    </section>
  );
}

export function StaffingAlertsState() {
  return (
    <section className="screen">
      <h2>Staffing & Alerts</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
        {[
          { label: 'On shift', value: '3 / 4 staff' },
          { label: 'Late clock-in', value: 'Grace Cleaner' },
          { label: 'Unassigned tasks', value: '2 housekeeping' }
        ].map(s => (
          <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--mh-border)', fontSize: '.82rem' }}>
            <span>{s.label}</span><span style={{ color: '#5a6c5f' }}>{s.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function BaselineState() {
  return (
    <section className="screen">
      <h2>Still Missing — Baseline</h2>
      <p style={{ color: '#5a6c5f', marginTop: 8 }}>Multi-language support, accessibility audit, and responsive tablet layout refinements.</p>
    </section>
  );
}

export function ExecutionState() {
  return (
    <section className="screen">
      <h2>Still Missing — Execution</h2>
      <p style={{ color: '#5a6c5f', marginTop: 8 }}>Batch operation previews, bulk email/SMS dispatch, and automated report scheduling.</p>
    </section>
  );
}

export function AdvancedControlsState() {
  return (
    <section className="screen">
      <h2>Advanced Features Controls</h2>
      <p style={{ color: '#5a6c5f', marginTop: 8 }}>Dynamic pricing rules, seasonal rate overrides, and auto-upgrade logic for loyalty tiers.</p>
    </section>
  );
}

export function AdvancedAutomationState() {
  return (
    <section className="screen">
      <h2>Advanced Features Automation</h2>
      <p style={{ color: '#5a6c5f', marginTop: 8 }}>Automated pre-arrival emails, smart room assignment, and revenue management suggestions.</p>
    </section>
  );
}

export function GuestProfileState() {
  return (
    <section className="screen">
      <h2>Guest Questionnaire Profile</h2>
      <p style={{ color: '#5a6c5f', marginTop: 8 }}>Dietary, activity, and transport preferences collected pre-arrival to personalize the guest experience.</p>
    </section>
  );
}

export function GuestCompletionState() {
  return (
    <section className="screen">
      <h2>Guest Questionnaire Completion</h2>
      <p style={{ color: '#5a6c5f', marginTop: 8 }}>Track completion rates, send reminders, and surface preference data to staff dashboard.</p>
    </section>
  );
}

export function GalleryPublicState() {
  return (
    <section className="screen">
      <h2>Gallery — Public Tabs</h2>
      <p style={{ color: '#5a6c5f', marginTop: 8 }}>Public gallery with category tabs (Lodge, Rooms, Activities, Events), lightbox viewer, and sharing.</p>
    </section>
  );
}

export function GalleryAdminState() {
  return (
    <section className="screen">
      <h2>Gallery — Upload & Admin</h2>
      <p style={{ color: '#5a6c5f', marginTop: 8 }}>Staff media manager with drag-reorder, captions, featured flags, and bulk upload. Access via <strong>/app/gallery</strong>.</p>
    </section>
  );
}

export function RolloutState() {
  return (
    <section className="screen">
      <h2>Complete Features Rollout</h2>
      <p style={{ color: '#5a6c5f', marginTop: 8 }}>Final integration testing, user acceptance testing, and production deployment checklist sign-off.</p>
    </section>
  );
}

export function CloseoutState() {
  return (
    <section className="screen">
      <h2>Complete Features Closeout</h2>
      <p style={{ color: '#5a6c5f', marginTop: 8 }}>Post-deployment monitoring, performance benchmarks, and handover documentation.</p>
    </section>
  );
}
