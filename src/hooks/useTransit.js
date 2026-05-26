import { useMemo } from 'react';
import { mockDb } from '../lib/mockDb';

export function useTransitTrips() {
  return useMemo(() => {
    return mockDb.findAll('transit_trips').map(t => ({
      ...t,
      driver: mockDb.findById('staff', t.driverId),
      booking: mockDb.findById('bookings', t.bookingId)
    }));
  }, []);
}

export function useTransitTrip(tripId) {
  return useMemo(() => mockDb.findById('transit_trips', tripId), [tripId]);
}

export function useDriverTrips(driverId) {
  return useMemo(() =>
    mockDb.where('transit_trips', t => t.driverId === driverId), [driverId]);
}

export function useGateLog() {
  return useMemo(() => mockDb.findAll('gate_log'), []);
}

export function useActiveVisitors() {
  return useMemo(() =>
    mockDb.where('gate_log', g => g.status === 'on_site'), []);
}
