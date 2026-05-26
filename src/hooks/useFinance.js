import { useMemo } from 'react';
import { mockDb } from '../lib/mockDb';

export function useTabCharges(bookingId) {
  return useMemo(() =>
    mockDb.where('tab_charges', tc => tc.bookingId === bookingId), [bookingId]);
}

export function useAllCharges() {
  return useMemo(() => mockDb.findAll('tab_charges'), []);
}

export function useChargesByCategory() {
  return useMemo(() => {
    const byCat = {};
    mockDb.findAll('tab_charges').forEach(c => {
      byCat[c.category] = (byCat[c.category] || 0) + c.amount;
    });
    return byCat;
  }, []);
}

export function useLostAndFound() {
  return useMemo(() => mockDb.findAll('lost_and_found'), []);
}

export function useLinenInventory() {
  return useMemo(() => mockDb.findAll('linen_inventory'), []);
}

export function useMaintenanceTickets() {
  return useMemo(() => mockDb.findAll('maintenance_tickets'), []);
}
