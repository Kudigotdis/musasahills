import { useMemo } from 'react';
import { mockDb, getRoomsWithBookings } from '../lib/mockDb';

export function useRooms() {
  return useMemo(() => getRoomsWithBookings(), []);
}

export function useRoom(roomId) {
  return useMemo(() => mockDb.findById('rooms', roomId), [roomId]);
}

export function useRoomsByStatus(status) {
  return useMemo(() => mockDb.where('rooms', r => r.status === status), [status]);
}

export function useDeepCleanAlerts() {
  return useMemo(() => mockDb.where('rooms', r => r.deepCleanCount >= 5), []);
}
