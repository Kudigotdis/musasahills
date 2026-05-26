import { useMemo } from 'react';
import { mockDb } from '../lib/mockDb';
import { getBookingsWithGuests } from '../lib/mockDb';

export function useGuests() {
  return useMemo(() => mockDb.findAll('guests'), []);
}

export function useGuest(guestId) {
  return useMemo(() => mockDb.findById('guests', guestId), [guestId]);
}

export function useGuestBookingHistory(guestId) {
  return useMemo(() =>
    getBookingsWithGuests().filter(b => b.guestId === guestId), [guestId]);
}

export function useCurrentGuests() {
  return useMemo(() =>
    getBookingsWithGuests().filter(b => b.status === 'checked_in'), []);
}

export function useBlacklistedGuests() {
  return useMemo(() =>
    mockDb.where('guests', g => g.blacklisted), []);
}
