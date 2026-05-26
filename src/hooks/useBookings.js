import { useMemo } from 'react';
import { mockDb, getBookingsWithGuests } from '../lib/mockDb';
import { isAfter, isBefore, isToday, parseISO } from 'date-fns';

export function useBookings() {
  return useMemo(() => getBookingsWithGuests(), []);
}

export function useBooking(bookingId) {
  return useMemo(() => {
    const b = mockDb.findById('bookings', bookingId);
    if (!b) return null;
    return {
      ...b,
      guest: mockDb.findById('guests', b.guestId),
      room: mockDb.findById('rooms', b.roomId),
      charges: mockDb.where('tab_charges', tc => tc.bookingId === bookingId)
    };
  }, [bookingId]);
}

export function useBookingsByStatus(status) {
  return useMemo(() => {
    const raw = mockDb.where('bookings', b => b.status === status);
    return raw.map(b => ({
      ...b,
      guest: mockDb.findById('guests', b.guestId),
      room: mockDb.findById('rooms', b.roomId)
    }));
  }, [status]);
}

export function useTodayArrivals() {
  return useMemo(() => {
    return mockDb.findAll('bookings').filter(b =>
      (b.status === 'confirmed' || b.status === 'pending') &&
      isToday(parseISO(b.checkIn))
    );
  }, []);
}

export function useTodayDepartures() {
  return useMemo(() => {
    return mockDb.findAll('bookings').filter(b =>
      (b.status === 'checked_in') && isToday(parseISO(b.checkOut))
    );
  }, []);
}

export function usePendingDeposits() {
  return useMemo(() => {
    return getBookingsWithGuests().filter(b =>
      b.status === 'pending' || (b.depositPaid < b.totalAmount * 0.5)
    );
  }, []);
}

export function useVisitorCount() {
  return useMemo(() => {
    return mockDb.sum('bookings', 'visitorCount', b => b.status === 'checked_in');
  }, []);
}
