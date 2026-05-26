import { useMemo } from 'react';
import { mockDb } from '../lib/mockDb';

export function useStaff() {
  return useMemo(() => mockDb.findAll('staff'), []);
}

export function useStaffByRole(role) {
  return useMemo(() => mockDb.where('staff', s => s.role === role), [role]);
}

export function useShifts() {
  return useMemo(() => mockDb.findAll('staff_shifts'), []);
}

export function useShiftsByStaff(staffId) {
  return useMemo(() =>
    mockDb.where('staff_shifts', s => s.staffId === staffId), [staffId]);
}

export function useHousekeepingTasks() {
  return useMemo(() => mockDb.findAll('housekeeping_tasks'), []);
}

export function useTasksByStaff(staffId) {
  return useMemo(() =>
    mockDb.where('housekeeping_tasks', t => t.assignedTo === staffId), [staffId]);
}
