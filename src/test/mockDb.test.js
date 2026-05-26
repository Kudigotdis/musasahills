import { describe, it, expect, beforeEach } from 'vitest';
import { mockDb, getBookingsWithGuests, getRoomsWithBookings } from '../lib/mockDb';

beforeEach(() => {
  mockDb.clear();
  mockDb.seed();
});

describe('mockDb CRUD', () => {
  it('findAll returns all records for a table', () => {
    const rooms = mockDb.findAll('rooms');
    expect(rooms.length).toBeGreaterThan(0);
    expect(rooms[0]).toHaveProperty('id');
    expect(rooms[0]).toHaveProperty('name');
  });

  it('findAll returns empty array for unknown table', () => {
    expect(mockDb.findAll('nonexistent')).toEqual([]);
  });

  it('findById returns a single record', () => {
    const room = mockDb.findById('rooms', 1);
    expect(room).not.toBeNull();
    expect(room.id).toBe(1);
  });

  it('findById returns null for missing record', () => {
    expect(mockDb.findById('rooms', 9999)).toBeNull();
  });

  it('insert adds a record and assigns auto-incremented id', () => {
    const a = mockDb.insert('rooms', { name: 'A', status: 'clean' });
    const b = mockDb.insert('rooms', { name: 'B', status: 'clean' });
    expect(b.id).toBe(a.id + 1);
  });

  it('update modifies an existing record', () => {
    mockDb.update('rooms', 1, { status: 'maintenance' });
    expect(mockDb.findById('rooms', 1).status).toBe('maintenance');
  });

  it('update returns null for missing record', () => {
    expect(mockDb.update('rooms', 9999, {})).toBeNull();
  });

  it('delete removes a record', () => {
    mockDb.delete('rooms', 1);
    expect(mockDb.findById('rooms', 1)).toBeNull();
  });

  it('findWhere filters records', () => {
    const dirty = mockDb.findWhere('rooms', r => r.status === 'dirty');
    dirty.forEach(r => expect(r.status).toBe('dirty'));
  });

  it('count returns correct count', () => {
    expect(mockDb.count('rooms')).toBeGreaterThan(0);
  });

  it('handles unknown table gracefully', () => {
    expect(mockDb.findWhere('ghost_table', () => true)).toEqual([]);
    expect(mockDb.findAll('ghost_table')).toEqual([]);
  });
});

describe('Booking lifecycle flows', () => {
  it('creates booking and cancels it', () => {
    const booking = mockDb.insert('bookings', { roomId: 1, guestId: 'g1', status: 'confirmed', totalAmount: 300 });
    mockDb.update('bookings', booking.id, { status: 'cancelled' });
    expect(mockDb.findById('bookings', booking.id).status).toBe('cancelled');
  });

  it('checkout sets room dirty', () => {
    mockDb.update('rooms', 1, { status: 'dirty' });
    expect(mockDb.findById('rooms', 1).status).toBe('dirty');
  });

  it('housekeeping sets room clean', () => {
    mockDb.update('rooms', 1, { status: 'clean' });
    expect(mockDb.findById('rooms', 1).status).toBe('clean');
  });

  it('stock audit updates item count', () => {
    mockDb.update('stock_items', 1, { currentCount: 99, lastAudited: new Date().toISOString() });
    expect(mockDb.findById('stock_items', 1).currentCount).toBe(99);
  });
});

describe('Joins', () => {
  it('getBookingsWithGuests returns bookings with guest/room data', () => {
    const bookings = getBookingsWithGuests();
    bookings.forEach(b => {
      expect(b).toHaveProperty('guest');
      expect(b).toHaveProperty('room');
      if (b.guest) expect(b.guest).toHaveProperty('fullName');
      if (b.room) expect(b.room).toHaveProperty('name');
    });
  });

  it('getRoomsWithBookings returns rooms with current booking', () => {
    const rooms = getRoomsWithBookings();
    rooms.forEach(r => {
      expect(r).toHaveProperty('status');
      expect(r).toHaveProperty('currentBooking');
    });
  });
});
