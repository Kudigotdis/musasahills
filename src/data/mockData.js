const today = new Date();
const day = (offset) => {
  const d = new Date(today);
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
};

export const mockRooms = [
  { id: 1, name: 'Room 1 — Acacia Suite', type: 'Luxury Double', status: 'occupied', baseRate: 120, floorRate: 75, healthScore: 92, deepCleanCount: 3, lastDeepClean: day(-14), basePhotoUrl: null },
  { id: 2, name: 'Room 2 — Baobab Room', type: 'Luxury Double', status: 'clean', baseRate: 120, floorRate: 75, healthScore: 88, deepCleanCount: 2, lastDeepClean: day(-7), basePhotoUrl: null },
  { id: 3, name: 'Room 3 — Marula Suite', type: 'Luxury Double', status: 'dirty', baseRate: 120, floorRate: 75, healthScore: 95, deepCleanCount: 5, lastDeepClean: day(-30), basePhotoUrl: null },
  { id: 4, name: 'Room 4 — Zambezi Room', type: 'Luxury Double', status: 'occupied', baseRate: 120, floorRate: 75, healthScore: 78, deepCleanCount: 4, lastDeepClean: day(-21), basePhotoUrl: null },
  { id: 5, name: 'Room 5 — Savannah Suite', type: 'Luxury Double', status: 'maintenance', baseRate: 150, floorRate: 75, healthScore: 65, deepCleanCount: 1, lastDeepClean: day(-3), basePhotoUrl: null },
  { id: 6, name: 'Room 6 — Sunset Room', type: 'Luxury Double', status: 'clean', baseRate: 120, floorRate: 75, healthScore: 100, deepCleanCount: 0, lastDeepClean: day(-2), basePhotoUrl: null }
];

export const mockGuests = [
  { id: 'g1', fullName: 'Tendai Mukanya', phone: '+263771234567', email: 'tendai@example.com', originCity: 'Harare', passportNumber: 'ZN123456', dietary: 'Vegetarian', violationFlag: false, blacklisted: false },
  { id: 'g2', fullName: 'Sarah Johnson', phone: '+263772345678', email: 'sarah@example.com', originCity: 'Bulawayo', passportNumber: 'ZN234567', dietary: 'Gluten-free', specialRequests: 'Early check-in preferred', violationFlag: false, blacklisted: false },
  { id: 'g3', fullName: 'Michael Brown', phone: '+263773456789', email: 'michael@example.com', originCity: 'London', passportNumber: 'UK987654', dietary: 'None', violationFlag: true, violationNotes: 'Smoking in room', blacklisted: false },
  { id: 'g4', fullName: 'Chipo Dube', phone: '+263774567890', email: 'chipo@example.com', originCity: 'Gweru', passportNumber: 'ZN345678', dietary: 'Halal', violationFlag: false, blacklisted: false }
];

export const mockBookings = [
  { id: 'b1', guestId: 'g1', roomId: 1, checkIn: day(-2), checkOut: day(3), status: 'checked_in', nightlyRate: 120, totalAmount: 600, depositPaid: 300, depositPaidAt: day(-5), isGroup: false, visitorCount: 2, adultsPolicyAccepted: true, source: 'direct', notes: 'Birthday celebration' },
  { id: 'b2', guestId: 'g2', roomId: 4, checkIn: day(-1), checkOut: day(4), status: 'checked_in', nightlyRate: 120, totalAmount: 600, depositPaid: 300, depositPaidAt: day(-3), isGroup: false, visitorCount: 1, adultsPolicyAccepted: true, source: 'online' },
  { id: 'b3', guestId: 'g3', roomId: 3, checkIn: day(-3), checkOut: day(0), status: 'checked_out', nightlyRate: 120, totalAmount: 360, depositPaid: 180, depositPaidAt: day(-7), isGroup: false, visitorCount: 1, adultsPolicyAccepted: true, source: 'direct' },
  { id: 'b4', guestId: 'g4', roomId: 0, checkIn: day(1), checkOut: day(4), status: 'confirmed', nightlyRate: 120, totalAmount: 360, depositPaid: 180, depositPaidAt: day(-1), isGroup: false, visitorCount: 2, adultsPolicyAccepted: true, source: 'direct' },
  { id: 'b5', guestId: 'g1', roomId: 0, checkIn: day(5), checkOut: day(10), status: 'pending', nightlyRate: 120, totalAmount: 600, depositPaid: 0, isGroup: true, groupName: 'Mukanya Family Reunion', eventType: 'wedding', visitorCount: 0, adultsPolicyAccepted: false, source: 'direct' },
  { id: 'b6', guestId: 'g2', roomId: 0, checkIn: day(-5), checkOut: day(-2), status: 'cancelled', nightlyRate: 120, totalAmount: 360, depositPaid: 180, depositPaidAt: day(-8), isGroup: false, visitorCount: 1, adultsPolicyAccepted: true, source: 'online' }
];

export const mockTabCharges = [
  { id: 'tc1', bookingId: 'b1', category: 'accommodation', description: 'Room charge — Night 1', amount: 120, postedBy: 'Admin User', createdAt: day(-2) },
  { id: 'tc2', bookingId: 'b1', category: 'bar', description: 'Dinner drinks', amount: 45, postedBy: 'Admin User', createdAt: day(-1) },
  { id: 'tc3', bookingId: 'b1', category: 'activity', description: 'Game drive', amount: 80, postedBy: 'Admin User', createdAt: day(-1) },
  { id: 'tc4', bookingId: 'b1', category: 'accommodation', description: 'Room charge — Night 2', amount: 120, postedBy: 'Admin User', createdAt: day(-1) },
  { id: 'tc5', bookingId: 'b1', category: 'transport', description: 'Airport transfer', amount: 35, postedBy: 'Admin User', createdAt: day(0) },
  { id: 'tc6', bookingId: 'b2', category: 'accommodation', description: 'Room charge — Night 1', amount: 120, postedBy: 'Admin User', createdAt: day(-1) },
  { id: 'tc7', bookingId: 'b2', category: 'housekeeping', description: 'Extra linen change', amount: 15, postedBy: 'Grace Cleaner', createdAt: day(0) },
  { id: 'tc8', bookingId: 'b3', category: 'accommodation', description: 'Room charge — Night 1', amount: 120, postedBy: 'Admin User', createdAt: day(-3) },
  { id: 'tc9', bookingId: 'b3', category: 'accommodation', description: 'Room charge — Night 2', amount: 120, postedBy: 'Admin User', createdAt: day(-2) },
  { id: 'tc10', bookingId: 'b3', category: 'accommodation', description: 'Room charge — Night 3', amount: 120, postedBy: 'Admin User', createdAt: day(-1) },
  { id: 'tc11', bookingId: 'b3', category: 'bar', description: 'Mini bar', amount: 28, postedBy: 'Admin User', createdAt: day(-1) }
];

export const mockStaff = [
  { id: 's1', name: 'Admin User', role: 'admin', pinHash: '1111', isActive: true },
  { id: 's2', name: 'Grace Cleaner', role: 'cleaner', pinHash: '2222', isActive: true },
  { id: 's3', name: 'Tapiwa Driver', role: 'driver', pinHash: '3333', isActive: true },
  { id: 's4', name: 'Kitchen Staff', role: 'kitchen', pinHash: '4444', isActive: true }
];

export const mockStockItems = [
  { id: 1, name: 'Tonic Water', category: 'bar', parLevel: 24, currentCount: 18, unit: 'bottles' },
  { id: 2, name: 'Whisky — Jameson', category: 'bar', parLevel: 12, currentCount: 7, unit: 'bottles' },
  { id: 3, name: 'Beer — Zambezi Lager', category: 'bar', parLevel: 48, currentCount: 32, unit: 'bottles' },
  { id: 4, name: 'Wine — Sauvignon Blanc', category: 'bar', parLevel: 18, currentCount: 5, unit: 'bottles' },
  { id: 5, name: 'Chicken Breasts', category: 'kitchen', parLevel: 20, currentCount: 14, unit: 'kg' },
  { id: 6, name: 'Rice', category: 'kitchen', parLevel: 25, currentCount: 22, unit: 'kg' },
  { id: 7, name: 'Cooking Oil', category: 'kitchen', parLevel: 10, currentCount: 3, unit: 'litres' },
  { id: 8, name: 'Cleaning Detergent', category: 'ops', parLevel: 15, currentCount: 8, unit: 'litres' },
  { id: 9, name: 'Toilet Paper', category: 'ops', parLevel: 100, currentCount: 42, unit: 'rolls' },
  { id: 10, name: 'White Bath Sheets', category: 'linen', parLevel: 60, currentCount: 48, unit: 'pieces' }
];

export const mockStockAudits = [];

export const mockTransitTrips = [
  { id: 't1', bookingId: 'b1', driverId: 's3', zone: 2, zoneFare: 35, destination: 'Town Centre', status: 'complete', dispatchedAt: day(-2), completedAt: day(-2) },
  { id: 't2', bookingId: 'b1', driverId: 's3', zone: 1, zoneFare: 20, destination: 'Airport', status: 'pending', dispatchedAt: null, completedAt: null },
  { id: 't3', bookingId: 'b2', driverId: 's3', zone: 3, zoneFare: 60, destination: 'Safari Park', status: 'en_route', dispatchedAt: day(0), completedAt: null }
];

export const mockGateLog = [
  { id: 'gl1', visitorName: 'John Moyo', vehicleReg: 'ABC 1234', entryTime: day(-1), exitTime: null, clearedBy: 's3', status: 'on_site' },
  { id: 'gl2', visitorName: 'Alice Ndlovu', vehicleReg: 'DEF 5678', entryTime: day(-2), exitTime: day(-1), clearedBy: 's3', status: 'cleared' }
];

export const mockMaintenanceTickets = [
  { id: 'mt1', roomId: 5, description: 'Air conditioning not cooling', severity: 'critical', status: 'open', photoUrls: [], assignedTo: null, loggedBy: 's1', createdAt: day(-1) },
  { id: 'mt2', roomId: 2, description: 'Tap dripping in bathroom', severity: 'low', status: 'in_progress', photoUrls: [], assignedTo: null, loggedBy: 's1', createdAt: day(-3) }
];

export const mockHousekeepingTasks = [
  { id: 'hk1', roomId: 3, taskType: 'full_clean', assignedTo: 's2', completed: false, checklist: [{ label: 'Strip beds', done: true }, { label: 'Vacuum floors', done: false }, { label: 'Clean bathroom', done: false }, { label: 'Restock amenities', done: false }], notes: '', createdAt: day(0) },
  { id: 'hk2', roomId: 1, taskType: 'express_refresh', assignedTo: 's2', completed: false, checklist: [{ label: 'Make beds', done: false }, { label: 'Refresh towels', done: false }, { label: 'Empty bins', done: false }], notes: 'Guest staying — knock before entering', createdAt: day(0) }
];

export const mockFeedPosts = [
  { id: 'fp1', mediaUrl: './assets/images/garden/0152c33081dbce732655fc92643e7210.jpg', mediaType: 'image', caption: 'Golden sunset over the savannah — another magical evening at Musasa Hills.', category: 'lodge', isJoinable: false, likesCount: 24, isActive: true, createdAt: day(-1) },
  { id: 'fp2', mediaUrl: './assets/images/garden/05079e3ffccee38b587e76eaba761e8d.jpg', mediaType: 'image', caption: 'Our Luxury Double rooms — comfort meets wilderness. Book your stay today.', category: 'rooms', isJoinable: true, joinLabel: 'Book This Room', likesCount: 18, isActive: true, createdAt: day(-2) },
  { id: 'fp3', mediaUrl: './assets/images/garden/0afd500053d35baafc65a7bf275e038b.jpg', mediaType: 'image', caption: 'Guided game drives every morning at 6AM. See the Big Five up close!', category: 'activities', isJoinable: true, joinLabel: 'Book a Game Drive', likesCount: 42, isActive: true, createdAt: day(-3) },
  { id: 'fp4', mediaUrl: './assets/images/garden/11b255945af5bf6959f4e6c0a64a50ba.jpg', mediaType: 'image', caption: 'Wedding season is here! Make your special day unforgettable at Musasa Hills.', category: 'events', isJoinable: true, joinLabel: 'Inquire About Events', likesCount: 35, isActive: true, createdAt: day(-4) },
  { id: 'fp5', mediaUrl: './assets/images/garden/16f6f0143a507a5f655a39034d92412d.jpg', mediaType: 'image', caption: 'Poolside relaxation at its finest. Our infinity pool overlooks the hills.', category: 'lodge', isJoinable: false, likesCount: 56, isActive: true, createdAt: day(-5) }
];

export const mockGalleryImages = [
  { id: 'gi1', category: 'lodge', roomId: null, url: './assets/images/rooms/DSC08235.JPG', caption: 'Evening sunset from the deck', showInSlideshow: true, sortOrder: 1, createdAt: day(-10) },
  { id: 'gi2', category: 'lodge', roomId: null, url: './assets/images/rooms/DSC08241.JPG', caption: 'Infinity pool view', showInSlideshow: true, sortOrder: 2, createdAt: day(-10) },
  { id: 'gi3', category: 'rooms', roomId: 1, url: './assets/images/rooms/DSC08274.JPG', caption: 'Acacia Suite — king bed', showInSlideshow: true, sortOrder: 3, createdAt: day(-8) },
  { id: 'gi4', category: 'activities', roomId: null, url: './assets/images/rooms/DSC08324.JPG', caption: 'Game drive vehicles', showInSlideshow: false, sortOrder: 4, createdAt: day(-5) },
  { id: 'gi5', category: 'events', roomId: null, url: './assets/images/rooms/DSC08368.JPG', caption: 'Wedding setup on the lawn', showInSlideshow: true, sortOrder: 5, createdAt: day(-3) }
];

export const mockNotifications = [
  { id: 'n1', guestId: 'g1', type: 'booking_confirmed', message: 'Your booking (b1) has been confirmed.', channel: 'whatsapp', status: 'sent', createdAt: day(-5) },
  { id: 'n2', guestId: 'g2', type: 'payment_receipt', message: 'Deposit of $300 received for booking b2.', channel: 'whatsapp', status: 'sent', createdAt: day(-3) },
  { id: 'n3', guestId: 'g3', type: 'checkout_reminder', message: 'Checkout is tomorrow at 10AM.', channel: 'whatsapp', status: 'failed', createdAt: day(-1) }
];

export const mockStaffShifts = [
  { id: 'ss1', staffId: 's2', shiftDate: day(0), startTime: '08:00', endTime: '16:00', assignedRooms: [1, 3], status: 'scheduled' },
  { id: 'ss2', staffId: 's3', shiftDate: day(0), startTime: '06:00', endTime: '18:00', assignedRooms: [], status: 'scheduled' },
  { id: 'ss3', staffId: 's2', shiftDate: day(1), startTime: '09:00', endTime: '17:00', assignedRooms: [2, 4], status: 'scheduled' }
];

export const mockLinenInventory = [
  { id: 'li1', roomId: 1, itemName: 'Bath Sheet', quantity: 4, washCount: 12, replaceAtWashes: 50 },
  { id: 'li2', roomId: 1, itemName: 'Duvet Cover', quantity: 2, washCount: 8, replaceAtWashes: 50 },
  { id: 'li3', roomId: 1, itemName: 'Pillow Slip', quantity: 8, washCount: 15, replaceAtWashes: 50 },
  { id: 'li4', roomId: 2, itemName: 'Bath Sheet', quantity: 4, washCount: 3, replaceAtWashes: 50 }
];

export const mockLostAndFound = [
  { id: 'lf1', description: 'Silver watch — Seiko', roomId: 3, foundBy: 's2', foundAt: day(-1), claimed: false },
  { id: 'lf2', description: 'Reading glasses', roomId: 1, foundBy: 's2', foundAt: day(-2), claimed: true, claimedAt: day(-1) }
];

export const mockPriceRules = [
  { id: 1, ruleType: 'weekend', conditionValue: 0, multiplier: 1.2, label: 'Weekend surcharge (Fri-Sat)', isActive: true },
  { id: 2, ruleType: 'last_minute', conditionValue: 3, multiplier: 0.9, label: 'Last minute — booked within 3 days', isActive: true },
  { id: 3, ruleType: 'seasonal', conditionValue: 12, multiplier: 1.3, label: 'Peak season (Dec)', isActive: true }
];

export const mockLocalRecommendations = [
  { id: 1, name: 'Boma Restaurant', category: 'restaurant', distanceKm: 2.5, priceRange: '$$', transportZones: { 1: 20, 2: 35, 3: 60 }, isActive: true },
  { id: 2, name: 'Victoria Falls Tour', category: 'tour', distanceKm: 65, priceRange: '$$$', transportZones: { 1: 20, 2: 35, 3: 60 }, isActive: true },
  { id: 3, name: 'Airport Transfer', category: 'transport', distanceKm: 22, priceRange: '$', transportZones: { 1: 20 }, isActive: true }
];

export const mockSpareParts = [
  { id: 1, name: 'Generator air filter', category: 'mechanical', stockCount: 2, reorderAt: 3, linkedTicketId: null },
  { id: 2, name: 'LED bulb (warm)', category: 'electrical', stockCount: 0, reorderAt: 10, linkedTicketId: null },
  { id: 3, name: 'Tap washer', category: 'plumbing', stockCount: 15, reorderAt: 5, linkedTicketId: 'mt2' }
];

export const mockAuditTrail = [
  { id: 'at1', staffId: 's1', action: 'booking.created', entity: 'booking', entityId: 'b1', metadata: { roomId: 1 }, createdAt: day(-5) },
  { id: 'at2', staffId: 's1', action: 'booking.checked_in', entity: 'booking', entityId: 'b1', metadata: {}, createdAt: day(-2) },
  { id: 'at3', staffId: 's1', action: 'rate.updated', entity: 'room', entityId: '1', metadata: { oldRate: 120, newRate: 135 }, createdAt: day(-3) }
];

export const mockUtilityLog = [
  { id: 'ul1', generatorFuelPercent: 65, generatorRunHours: 4.2, waterStorageLitres: 850, loggedBy: 's1', loggedAt: day(-1) },
  { id: 'ul2', generatorFuelPercent: 52, generatorRunHours: 8.5, waterStorageLitres: 720, loggedBy: 's1', loggedAt: day(0) }
];
