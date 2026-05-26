import { useState } from 'react';
import StateGrid from '../components/shell/StateGrid';
import { stateGroups } from '../data/appMap';
import { LostAndFoundRegister, LinenTracker, LoyaltyProgram, PaymentPlanManager, AccountingExport } from '../components/finance';
import { StaffScheduler, NoticeBoard } from '../components/staff';
import { BulkWhatsApp, LocalRecsGuestView } from '../components/communications';

const SECTIONS = [
  { key: 'lost_found', label: 'Lost & Found Register', component: LostAndFoundRegister },
  { key: 'linen', label: 'Linen Wear Tracker', component: LinenTracker },
  { key: 'scheduling', label: 'Staff Scheduling', component: StaffScheduler },
  { key: 'loyalty', label: 'Guest Loyalty', component: LoyaltyProgram },
  { key: 'notice_board', label: 'Notice Board', component: NoticeBoard },
  { key: 'bulk_whatsapp', label: 'Bulk WhatsApp', component: BulkWhatsApp },
  { key: 'local_recs', label: 'Local Recommendations', component: LocalRecsGuestView },
  { key: 'payment_plans', label: 'Payment Plans', component: PaymentPlanManager },
  { key: 'accounting', label: 'Accounting Export', component: AccountingExport }
];

export default function GlobalPage() {
  const [activeSection, setActiveSection] = useState(null);

  if (activeSection) {
    const section = SECTIONS.find(s => s.key === activeSection);
    if (section) {
      const Component = section.component;
      return (
        <div>
          <button className="btn btn-sm btn-ghost" style={{ marginBottom: 8 }} onClick={() => setActiveSection(null)}>← Back to Global</button>
          <Component />
        </div>
      );
    }
  }

  return (
    <div>
      <StateGrid title="Global" note="System and role states" states={stateGroups.global} basePath="/global" />
      <div style={{ marginTop: 16 }}>
        <h3 style={{ fontSize: '.82rem', margin: '0 0 8px', color: '#5a6c5f', textTransform: 'uppercase', letterSpacing: '.05em' }}>Operations</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
          {SECTIONS.map(s => (
            <button key={s.key} className="btn btn-md btn-secondary" onClick={() => setActiveSection(s.key)}>
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
