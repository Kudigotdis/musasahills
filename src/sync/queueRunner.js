import { mockDb } from '../lib/mockDb';

export async function runQueuedAction(item) {
  if (!item || !item.type) {
    throw new Error('Invalid queue item');
  }

  switch (item.type) {
    case 'booking.create': {
      mockDb.create('bookings', item.payload);
      break;
    }
    case 'booking.update': {
      mockDb.update('bookings', item.payload.id, item.payload);
      break;
    }
    case 'booking.cancel': {
      mockDb.update('bookings', item.payload.id, { status: 'cancelled' });
      break;
    }
    case 'charge.add': {
      mockDb.create('tab_charges', item.payload);
      break;
    }
    case 'room.update': {
      mockDb.update('rooms', item.payload.id, item.payload);
      break;
    }
    case 'stock.update': {
      mockDb.update('stock_items', item.payload.id, item.payload);
      break;
    }
    case 'transit.create': {
      mockDb.create('transit_trips', item.payload);
      break;
    }
    case 'transit.update': {
      mockDb.update('transit_trips', item.payload.id, item.payload);
      break;
    }
    case 'demo.update': {
      break;
    }
    default:
      break;
  }

  await new Promise(r => setTimeout(r, 80));
  return { ok: true, id: item.id };
}
