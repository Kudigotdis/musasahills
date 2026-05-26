import { useState } from 'react';
import { useAuditTrail, useStaffAccounts } from '../../hooks/useSettings';
import { useRooms } from '../../hooks/useRooms';
import Button from '../shared/Button';
import RoomConfigEditor from './RoomConfigEditor';
import StaffAccountManager from './StaffAccountManager';
import TaxConfigPanel from './TaxConfigPanel';
import AuditTrailViewer from './AuditTrailViewer';
import BackupManager from './BackupManager';
import PricingRulesEditor from './PricingRulesEditor';
import LocalRecsEditor from './LocalRecsEditor';
import WhatsAppConfigPanel from './WhatsAppConfigPanel';
import ChannelManagerConfig from './ChannelManagerConfig';
import PolicyEngineEditor from './PolicyEngineEditor';

function CollapsibleSection({ title, defaultOpen, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ marginBottom: 10 }}>
      <div
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', padding: '8px 12px', background: 'var(--mh-light)', borderRadius: 8, border: '1px solid var(--mh-border)', fontSize: '.82rem', fontWeight: 600 }}
        onClick={() => setOpen(!open)}
      >
        <span>{title}</span>
        <span style={{ color: '#5a6c5f', fontSize: '.75rem' }}>{open ? '▲' : '▼'}</span>
      </div>
      {open && <div style={{ padding: '10px 0' }}>{children}</div>}
    </div>
  );
}

export default function SettingsHub() {
  const rooms = useRooms();
  const staff = useStaffAccounts();
  const audit = useAuditTrail();

  return (
    <section className="screen">
      <h2 style={{ marginBottom: 12 }}>Admin Settings</h2>

      <CollapsibleSection title="Property — Room Configuration" defaultOpen>
        <RoomConfigEditor />
      </CollapsibleSection>

      <CollapsibleSection title="Staff & Access">
        <StaffAccountManager />
        <div style={{ marginTop: 8, fontSize: '.78rem', color: '#5a6c5f' }}>
          {staff.filter(s => s.isActive).length} active · {staff.filter(s => !s.isActive).length} inactive
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Tax Configuration">
        <TaxConfigPanel />
      </CollapsibleSection>

      <CollapsibleSection title="Pricing Rules — Dynamic Rate Multipliers">
        <PricingRulesEditor />
      </CollapsibleSection>

      <CollapsibleSection title="Deposit & Cancellation Policy">
        <PolicyEngineEditor />
      </CollapsibleSection>

      <CollapsibleSection title="Local Recommendations">
        <LocalRecsEditor />
      </CollapsibleSection>

      <CollapsibleSection title="WhatsApp Notification">
        <WhatsAppConfigPanel />
      </CollapsibleSection>

      <CollapsibleSection title="OTA Channel Manager">
        <ChannelManagerConfig />
      </CollapsibleSection>

      <CollapsibleSection title="Audit Trail">
        <AuditTrailViewer />
      </CollapsibleSection>

      <CollapsibleSection title="Database Backups">
        <BackupManager />
      </CollapsibleSection>

      <div style={{ marginTop: 12, padding: '8px 12px', background: 'var(--mh-light)', borderRadius: 8, fontSize: '.78rem', color: '#5a6c5f', display: 'flex', justifyContent: 'space-between' }}>
        <span>App version: v1.0.0</span>
        <span>{rooms.length} rooms · {staff.length} staff · {audit.length} audit entries</span>
      </div>
    </section>
  );
}
