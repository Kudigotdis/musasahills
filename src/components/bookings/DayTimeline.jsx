import { useState } from 'react';
import { useBookings } from '../../hooks/useBookings';
import { useRooms } from '../../hooks/useRooms';
import { format, addDays, parseISO, isWithinInterval } from 'date-fns';
import Button from '../shared/Button';

export default function DayTimeline() {
  const rooms = useRooms();
  const allBookings = useBookings();
  const [weekStart, setWeekStart] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - d.getDay());
    return d;
  });

  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const activeBookings = allBookings.filter(b => b.status !== 'cancelled' && b.status !== 'no_show');

  function bookingForRoomOnDay(roomId, day) {
    return activeBookings.find(b => {
      if (b.roomId !== roomId) return false;
      const checkIn = parseISO(b.checkIn);
      const checkOut = parseISO(b.checkOut);
      return isWithinInterval(day, { start: checkIn, end: addDays(checkOut, -1) });
    });
  }

  const colorMap = {
    checked_in: '#2a5d3a',
    confirmed: '#4a7fa5',
    pending: '#b6964d',
    checked_out: '#6b7280'
  };

  return (
    <section className="screen">
      <h2>Booking Timeline</h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <Button size="sm" variant="secondary" onClick={() => setWeekStart(addDays(weekStart, -7))}>← Prev</Button>
        <span style={{ fontSize: '.82rem', fontWeight: 600 }}>
          {format(weekStart, 'MMM d')} — {format(addDays(weekStart, 6), 'MMM d, yyyy')}
        </span>
        <Button size="sm" variant="secondary" onClick={() => setWeekStart(addDays(weekStart, 7))}>Next →</Button>
      </div>

      <div className="timeline-grid">
        <div className="timeline-header">
          <div className="timeline-corner" />
          {days.map(day => (
            <div key={day.toISOString()} className="timeline-day-header">
              <span className="timeline-day-name">{format(day, 'EEE')}</span>
              <span className="timeline-day-date">{format(day, 'd')}</span>
            </div>
          ))}
        </div>

        {rooms.map(room => (
          <div key={room.id} className="timeline-row">
            <div className="timeline-room-label">
              <span className="timeline-room-dot" style={{ background: room.status === 'occupied' ? '#2a5d3a' : room.status === 'dirty' ? '#f59e0b' : room.status === 'maintenance' ? '#ef4444' : '#22c55e' }} />
              <span style={{ fontSize: '.72rem', fontWeight: 600 }}>{room.name}</span>
            </div>
            {days.map(day => {
              const booking = bookingForRoomOnDay(room.id, day);
              return (
                <div
                  key={day.toISOString()}
                  className="timeline-cell"
                  style={{
                    background: booking ? colorMap[booking.status] || '#b6964d' : 'transparent',
                    borderRadius: 3,
                    position: 'relative'
                  }}
                  title={booking ? `${booking.guest?.fullName} (${booking.status})` : ''}
                >
                  {booking && (
                    <span style={{ fontSize: '.6rem', color: '#fff', padding: '0 2px', display: 'block', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                      {booking.guest?.fullName?.split(' ')[0]}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, marginTop: 10, fontSize: '.7rem', color: '#5a6c5f' }}>
        {Object.entries({ checked_in: 'Occupied', confirmed: 'Confirmed', pending: 'Pending', checked_out: 'Departed' }).map(([key, label]) => (
          <span key={key} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: colorMap[key] }} />
            {label}
          </span>
        ))}
      </div>
    </section>
  );
}
