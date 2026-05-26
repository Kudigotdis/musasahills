import { useState, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { format, addDays, startOfWeek, eachDayOfInterval } from 'date-fns';
import { mockDb } from '../lib/mockDb';
import Icon from '../components/shared/Icon';

const FRIDGE_ITEMS = [
  { label: 'Local Craft Beers', price: 12 },
  { label: 'Organic Soda Pack', price: 8 },
  { label: 'Gourmet Cheese Platter', price: 15 },
  { label: 'Artisan Charcuterie Board', price: 18 },
];

function formatWeek(weekStart) {
  const from = format(weekStart, 'MMM d');
  const to = format(addDays(weekStart, 6), 'MMM d');
  return `${from} — ${to}`;
}

function todayStr() {
  return format(new Date(), 'yyyy-MM-dd');
}

function initRoomForm(room) {
  return {
    checkIn: todayStr(),
    nights: 2,
    people: 1,
    fridge: {},
  };
}

function computePrice(room, form) {
  const basePrice = room.baseRate || 120;
  const extraFee = room.floorRate || 15;
  const nights = Math.max(1, form.nights);
  const extraGuests = Math.max(0, form.people - 1);
  const roomSubtotal = basePrice * nights + extraGuests * extraFee * nights;
  let fridgeTotal = 0;
  for (const key of Object.keys(form.fridge || {})) {
    if (form.fridge[key]) {
      fridgeTotal += parseInt(key, 10);
    }
  }
  return { roomSubtotal, fridgeTotal, total: roomSubtotal + fridgeTotal };
}

export default function BookingCalendarPage() {
  const navigate = useNavigate();
  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date(), { weekStartsOn: 1 }));
  const rooms = mockDb.findAll('rooms');
  const bookings = mockDb.findAll('bookings');
  const [expandedId, setExpandedId] = useState(null);
  const [forms, setForms] = useState({});
  const touchStartRef = useRef(null);

  function handleTouchStart(e) {
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }

  function handleTouchEnd(e) {
    if (!touchStartRef.current) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
      if (dx > 0) prevWeek();
      else nextWeek();
    }
    touchStartRef.current = null;
  }

  const days = useMemo(() =>
    eachDayOfInterval({ start: weekStart, end: addDays(weekStart, 6) }),
    [weekStart]
  );

  function getStatus(roomId, date) {
    const ds = format(date, 'yyyy-MM-dd');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (date < today) return 'past';
    const b = bookings.find(booking =>
      booking.roomId === roomId &&
      ds >= booking.checkIn &&
      ds < booking.checkOut &&
      (booking.status === 'confirmed' || booking.status === 'checked_in')
    );
    return b ? 'booked' : 'free';
  }

  function toggleRoom(room) {
    if (expandedId === room.id) {
      setExpandedId(null);
    } else {
      setExpandedId(room.id);
      if (!forms[room.id]) {
        setForms(prev => ({ ...prev, [room.id]: initRoomForm(room) }));
      }
    }
  }

  function updateForm(roomId, patch) {
    setForms(prev => ({
      ...prev,
      [roomId]: { ...(prev[roomId] || initRoomForm({})), ...patch },
    }));
  }

  function toggleFridge(roomId, price) {
    setForms(prev => {
      const form = prev[roomId] || initRoomForm({});
      const fridge = { ...(form.fridge || {}) };
      if (fridge[price]) {
        delete fridge[price];
      } else {
        fridge[price] = true;
      }
      return { ...prev, [roomId]: { ...form, fridge } };
    });
  }

  function adjustCounter(roomId, field, delta) {
    const form = forms[roomId] || initRoomForm({});
    const current = form[field] || 1;
    const next = Math.max(1, current + delta);
    updateForm(roomId, { [field]: next });
  }

  function prevWeek() { setWeekStart(d => addDays(d, -7)); setExpandedId(null); }
  function nextWeek() { setWeekStart(d => addDays(d, 7)); setExpandedId(null); }

  return (
    <div className="bcal-page" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      <div className="bcal-header">
        <h1 className="bcal-title">Room Availability</h1>
        <span className="bcal-week-label">{formatWeek(weekStart)}</span>
      </div>

      <div className="bcal-room-list">
        {rooms.map(room => {
          const form = forms[room.id] || initRoomForm(room);
          const isExpanded = expandedId === room.id;
          const price = computePrice(room, form);

          return (
            <div
              key={room.id}
              className={`bcal-card ${isExpanded ? 'bcal-card-expanded' : ''}`}
              onClick={() => toggleRoom(room)}
            >
              <div className="bcal-card-header">
                <div className="bcal-card-name">{room.name}</div>
                <div className="bcal-card-rate">${room.baseRate} / night</div>
              </div>

              <div className="bcal-mini-cal">
                {days.map(d => {
                  const st = getStatus(room.id, d);
                  return (
                    <div key={d.toISOString()} className={`bcal-mini-day bcal-mini-${st}`}>
                      <span className="bcal-mini-day-name">{format(d, 'EEE')[0]}</span>
                      <span className="bcal-mini-day-date">{format(d, 'd')}</span>
                    </div>
                  );
                })}
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    className="bcal-config"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    onClick={e => e.stopPropagation()}
                  >
                    <div className="bcal-config-inner">
                      <button
                        className="btn btn-secondary"
                        style={{ width: '100%', marginBottom: 12 }}
                        onClick={e => { e.stopPropagation(); navigate('/room-gallery'); }}
                      >
                        View Room
                      </button>

                      <div className="bcal-config-field">
                        <label className="bcal-config-label">Check-In</label>
                        <input
                          type="date"
                          className="bcal-date-input"
                          value={form.checkIn}
                          onChange={e => updateForm(room.id, { checkIn: e.target.value })}
                        />
                      </div>

                      <div className="bcal-config-row">
                        <div className="bcal-config-field">
                          <label className="bcal-config-label">Nights</label>
                          <div className="counter">
                            <div className="counter-controls">
                              <button className="counter-btn" onClick={() => adjustCounter(room.id, 'nights', -1)}>
                                <Icon name="minus" size={16} />
                              </button>
                              <span className="bcal-counter-val">{form.nights}</span>
                              <button className="counter-btn" onClick={() => adjustCounter(room.id, 'nights', 1)}>
                                <Icon name="plus" size={16} />
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="bcal-config-field">
                          <label className="bcal-config-label">People (Guests)</label>
                          <div className="counter">
                            <div className="counter-controls">
                              <button className="counter-btn" onClick={() => adjustCounter(room.id, 'people', -1)}>
                                <Icon name="minus" size={16} />
                              </button>
                              <span className="bcal-counter-val">{form.people}</span>
                              <button className="counter-btn" onClick={() => adjustCounter(room.id, 'people', 1)}>
                                <Icon name="plus" size={16} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="bcal-config-hint">Base covers 1 person. Extra: ${room.floorRate || 75}/night each.</div>

                      <div className="bcal-config-field">
                        <label className="bcal-config-label">Stock Your Fridge</label>
                        <div className="bcal-fridge-list">
                          {FRIDGE_ITEMS.map(item => {
                            const checked = !!(form.fridge && form.fridge[item.price]);
                            return (
                              <label key={item.price} className="bcal-fridge-item" onClick={e => e.stopPropagation()}>
                                <div className="bcal-fridge-left">
                                  <input
                                    type="checkbox"
                                    className="bcal-fridge-cb"
                                    checked={checked}
                                    onChange={() => toggleFridge(room.id, item.price)}
                                  />
                                  <span>{item.label}</span>
                                </div>
                                <span className="bcal-fridge-price">+${item.price}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>

                      <div className="bcal-calc-bar">
                        <div className="bcal-calc-row">
                          <span>Room Rate Subtotal:</span>
                          <span>${price.roomSubtotal}</span>
                        </div>
                        <div className="bcal-calc-row">
                          <span>Fridge stock items:</span>
                          <span>${price.fridgeTotal}</span>
                        </div>
                        <div className="bcal-calc-row bcal-calc-total">
                          <span>Estimated Total:</span>
                          <span>${price.total}</span>
                        </div>
                      </div>

                      <button className="btn btn-primary btn-md" style={{ width: '100%', marginTop: 12 }}>
                        Reserve Room
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

    </div>
  );
}
