export const ROOM_STATUS = {
  CLEAN: 'clean',
  DIRTY: 'dirty',
  OCCUPIED: 'occupied',
  MAINTENANCE: 'maintenance'
};

export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CHECKED_IN: 'checked_in',
  CHECKED_OUT: 'checked_out',
  CANCELLED: 'cancelled',
  NO_SHOW: 'no_show'
};

export const TASK_TYPE = {
  EXPRESS_REFRESH: 'express_refresh',
  FULL_CLEAN: 'full_clean',
  LINEN_SWAP: 'linen_swap',
  DEEP_CLEAN: 'deep_clean'
};

export const TRANSIT_STATUS = {
  PENDING: 'pending',
  EN_ROUTE: 'en_route',
  COMPLETE: 'complete'
};

export const TICKET_SEVERITY = {
  LOW: 'low',
  CRITICAL: 'critical'
};

export const TICKET_STATUS = {
  OPEN: 'open',
  IN_PROGRESS: 'in_progress',
  RESOLVED: 'resolved'
};

export const ZONES = {
  1: { label: 'Local / Airport', fare: 20 },
  2: { label: 'Town Centre', fare: 35 },
  3: { label: 'Safari / Custom', fare: 60 }
};

export const TAB_CATEGORIES = ['accommodation', 'transport', 'housekeeping', 'bar', 'activity', 'other'];

export const MAX_VISITORS = 4;
export const DEEP_CLEAN_TRIGGER = 5;
export const DEPOSIT_PERCENT = 0.5;
export const CANCELLATION_FEE_PERCENT = 0.15;
export const FLOOR_RATE = 75;
export const MIN_BASE_RATE = 75;
export const MAX_BASE_RATE = 300;
export const PACKAGE_DISCOUNTS = [
  { minNights: 3, maxNights: 6, percent: 10 },
  { minNights: 7, maxNights: 13, percent: 15 },
  { minNights: 14, maxNights: 27, percent: 20 },
  { minNights: 28, percent: 30 }
];

export const FEEDBACK_RATING = { MIN: 1, MAX: 5 };
export const GALLERY_CATEGORIES = ['lodge', 'rooms', 'activities', 'events'];

export const LOYALTY_TIERS = [
  { name: 'Bronze', minPoints: 0, multiplier: 1 },
  { name: 'Silver', minPoints: 500, multiplier: 1.25 },
  { name: 'Gold', minPoints: 1500, multiplier: 1.5 }
];

export const POINTS_PER_DOLLAR = 10;
