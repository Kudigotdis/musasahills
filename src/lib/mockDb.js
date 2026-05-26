import {
  mockRooms, mockGuests, mockBookings, mockTabCharges, mockStaff,
  mockStockItems, mockStockAudits, mockTransitTrips, mockGateLog,
  mockMaintenanceTickets, mockHousekeepingTasks, mockFeedPosts,
  mockGalleryImages, mockNotifications, mockStaffShifts,
  mockLinenInventory, mockLostAndFound, mockPriceRules,
  mockLocalRecommendations, mockSpareParts, mockAuditTrail, mockUtilityLog
} from '../data/mockData';

const tables = {
  rooms: { data: mockRooms, key: 'id' },
  guests: { data: mockGuests, key: 'id' },
  bookings: { data: mockBookings, key: 'id' },
  tab_charges: { data: mockTabCharges, key: 'id' },
  staff: { data: mockStaff, key: 'id' },
  stock_items: { data: mockStockItems, key: 'id' },
  stock_audits: { data: mockStockAudits, key: 'id' },
  transit_trips: { data: mockTransitTrips, key: 'id' },
  gate_log: { data: mockGateLog, key: 'id' },
  maintenance_tickets: { data: mockMaintenanceTickets, key: 'id' },
  housekeeping_tasks: { data: mockHousekeepingTasks, key: 'id' },
  feed_posts: { data: mockFeedPosts, key: 'id' },
  gallery_images: { data: mockGalleryImages, key: 'id' },
  notifications: { data: mockNotifications, key: 'id' },
  staff_shifts: { data: mockStaffShifts, key: 'id' },
  linen_inventory: { data: mockLinenInventory, key: 'id' },
  lost_and_found: { data: mockLostAndFound, key: 'id' },
  price_rules: { data: mockPriceRules, key: 'id' },
  local_recommendations: { data: mockLocalRecommendations, key: 'id' },
  spare_parts: { data: mockSpareParts, key: 'id' },
  audit_trail: { data: mockAuditTrail, key: 'id' },
  utility_log: { data: mockUtilityLog, key: 'id' }
};

let idCounter = 1000;

function table(name) {
  const t = tables[name];
  if (!t) throw new Error(`Unknown mock table: ${name}`);
  return t;
}

export const mockDb = {
  _init() {
    idCounter = 1000;
  },

  clear() {
    Object.keys(tables).forEach(key => {
      tables[key].data = [];
    });
    idCounter = 1000;
  },

  seed() {
    const seeds = {
      rooms: mockRooms, guests: mockGuests, bookings: mockBookings,
      tab_charges: mockTabCharges, staff: mockStaff,
      stock_items: mockStockItems, stock_audits: mockStockAudits,
      transit_trips: mockTransitTrips, gate_log: mockGateLog,
      maintenance_tickets: mockMaintenanceTickets,
      housekeeping_tasks: mockHousekeepingTasks, feed_posts: mockFeedPosts,
      gallery_images: mockGalleryImages, notifications: mockNotifications,
      staff_shifts: mockStaffShifts, linen_inventory: mockLinenInventory,
      lost_and_found: mockLostAndFound, price_rules: mockPriceRules,
      local_recommendations: mockLocalRecommendations,
      spare_parts: mockSpareParts, audit_trail: mockAuditTrail,
      utility_log: mockUtilityLog
    };
    Object.entries(seeds).forEach(([key, data]) => {
      if (tables[key]) tables[key].data = [...data];
    });
    idCounter = 1000;
  },

  findAll(tableName) {
    try {
      return [...table(tableName).data];
    } catch {
      return [];
    }
  },

  findWhere(tableName, predicate) {
    try {
      return table(tableName).data.filter(predicate);
    } catch {
      return [];
    }
  },

  findById(tableName, id) {
    const t = table(tableName);
    return t.data.find(item => item[t.key] === id) || null;
  },

  where(tableName, predicate) {
    try {
      return table(tableName).data.filter(predicate);
    } catch {
      return [];
    }
  },

  findOne(tableName, predicate) {
    return table(tableName).data.find(predicate) || null;
  },

  insert(tableName, item) {
    const t = table(tableName);
    const newItem = { ...item, id: ++idCounter };
    t.data.push(newItem);
    return newItem;
  },

  update(tableName, id, changes) {
    const t = table(tableName);
    const idx = t.data.findIndex(item => item[t.key] === id);
    if (idx === -1) return null;
    t.data[idx] = { ...t.data[idx], ...changes };
    return t.data[idx];
  },

  delete(tableName, id) {
    const t = table(tableName);
    const idx = t.data.findIndex(item => item[t.key] === id);
    if (idx === -1) return false;
    t.data.splice(idx, 1);
    return true;
  },

  count(tableName, predicate) {
    const all = table(tableName).data;
    return predicate ? all.filter(predicate).length : all.length;
  },

  sum(tableName, field, predicate) {
    const all = table(tableName).data;
    const filtered = predicate ? all.filter(predicate) : all;
    return filtered.reduce((acc, item) => acc + (Number(item[field]) || 0), 0);
  }
};

export function getBookingsWithGuests() {
  return mockBookings.map(b => ({
    ...b,
    guest: mockGuests.find(g => g.id === b.guestId) || null,
    room: mockRooms.find(r => r.id === b.roomId) || null,
    charges: mockTabCharges.filter(tc => tc.bookingId === b.id)
  }));
}

export function getRoomsWithBookings() {
  return mockRooms.map(r => ({
    ...r,
    currentBooking: mockBookings.find(b => b.roomId === r.id && (b.status === 'checked_in' || b.status === 'confirmed')),
    upcomingBookings: mockBookings.filter(b => b.roomId === r.id && b.status === 'pending'),
    tickets: mockMaintenanceTickets.filter(mt => mt.roomId === r.id)
  }));
}
