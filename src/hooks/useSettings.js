import { useMemo } from 'react';
import { mockDb } from '../lib/mockDb';

export function useAuditTrail() {
  return useMemo(() => {
    return mockDb.findAll('audit_trail').map(a => ({
      ...a,
      staff: mockDb.findById('staff', a.staffId)
    })).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, []);
}

export function useStaffAccounts() {
  return useMemo(() => mockDb.findAll('staff'), []);
}

export function useNotificationsLog() {
  return useMemo(() => mockDb.findAll('notifications'), []);
}

export function useBackupStatus() {
  return useMemo(() => ({
    tables: Object.keys(mockDb.findAll).length,
    lastBackup: null,
    size: 'mock'
  }), []);
}
