import { useMemo } from 'react';
import { mockDb, getBookingsWithGuests } from '../lib/mockDb';

export function useRateControls() {
  return useMemo(() => mockDb.findAll('rooms'), []);
}

export function useRevenueProjections() {
  return useMemo(() => {
    const active = getBookingsWithGuests().filter(b => b.status === 'confirmed' || b.status === 'checked_in');
    const totalGuaranteed = active.reduce((s, b) => s + b.totalAmount, 0);
    const totalDeposits = active.reduce((s, b) => s + b.depositPaid, 0);
    const count = active.length;
    return {
      bookings: active,
      totalBooked: totalGuaranteed,
      totalCollected: totalDeposits,
      outstanding: totalGuaranteed - totalDeposits,
      avgPerBooking: count ? Math.round(totalGuaranteed / count) : 0,
      count
    };
  }, []);
}

export function useNightAuditData() {
  return useMemo(() => {
    const todayCharges = mockDb.findAll('tab_charges');
    const byCategory = {};
    todayCharges.forEach(c => {
      byCategory[c.category] = (byCategory[c.category] || 0) + c.amount;
    });
    return {
      total: todayCharges.reduce((s, c) => s + c.amount, 0),
      count: todayCharges.length,
      byCategory
    };
  }, []);
}

export function usePriceRules() {
  return useMemo(() => mockDb.findAll('price_rules'), []);
}

export function useUtilityLog() {
  return useMemo(() => mockDb.findAll('utility_log'), []);
}
