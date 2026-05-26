import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import Icon from '../components/shared/Icon';

const MENU_ITEMS = [
  { to: '/gallery', label: 'Rooms', icon: 'bed' },
  { to: '/guest', label: 'Guest Portal', icon: 'user' },
];

const EXP_CONTENT = {
  activities: {
    title: 'Lawn Games & Activities',
    body: `
      <div class="exp-badge">20+ games on the lawn</div>
      <p><strong>Unleash your playful side</strong> under the African sun. The Musasa lawns are dotted with classic and quirky games for all ages — from competitive tournaments to lazy afternoon giggles.</p>
      <div class="exp-tags">
        <span class="exp-tag">Croquet</span>
        <span class="exp-tag">Giant Jenga</span>
        <span class="exp-tag">Bocce Ball</span>
        <span class="exp-tag">Kubb (Viking Chess)</span>
        <span class="exp-tag">Cornhole</span>
        <span class="exp-tag">Disc Golf</span>
        <span class="exp-tag">Ladder Toss</span>
        <span class="exp-tag">Giant Connect 4</span>
      </div>
      <p>We rotate over 20 different lawn games — including spikeball, ring toss, badminton, and barefoot boules. Perfect for families, groups, or a spontaneous date challenge.</p>
      <div class="exp-highlight">Free for lodge guests · Day visitors: $5 (kids $2)</div>
      <p>Games available daily from 9am – 6pm. Our team can arrange a guided tournament or just leave you to explore.</p>
    `,
    cta: 'Arrange a game session',
  },
  garden: {
    title: 'The Garden Sanctuary',
    body: `
      <div class="exp-badge">Photographer's dream · Poolside bites</div>
      <p>Step into a botanical haven woven into the granite kopjes of Matobo Hills. Musasa Gardens feature manicured pathways, indigenous flower beds, a sparkling plunge pool, and dreamy picnic spots.</p>
      <div class="exp-feature">
        <span>Day entry: <strong>$5 adults / $2 children</strong></span>
        <span>Includes access to pool, garden lounge, and outdoor showers</span>
      </div>
      <p>Add lunch & drinks: Our garden kitchen serves fresh salads, wraps, and homemade lemonades. For a true treat, book a "garden high tea" with scones and rooibos iced tea.</p>
      <div class="exp-highlight">Open daily 8am – 6pm · No reservation needed for day entry</div>
      <p>Pro tip: come on weekdays for a quieter, meditative escape. Kids under 3 enter free!</p>
    `,
    cta: 'Plan your garden day',
  },
  weddings: {
    title: 'Mirrored Monoliths · Private Vows',
    body: `
      <div class="exp-badge">The most unique wedding photography in Zimbabwe</div>
      <p>Say "I do" surrounded by reflective pillars and mirrored monoliths — an ethereal installation that mirrors the sky, granite, and your love story. Musasa Hills offers an exclusive private garden photography booking for elopements, engagement shoots, or wedding portraits.</p>
      <div class="exp-highlight">Private garden access for photography: $100</div>
      <p><strong>What's included:</strong><br>
      2-hour exclusive use of the mirrored monoliths & reflective pillar garden<br>
      No disturbance from other guests (complete privacy)<br>
      Complimentary sparkling juice toast for two<br>
      Styling assistance: we can place florals or fabric to enhance reflections</p>
      <p>Many couples combine this with a sunset ceremony arrangement (+$250 includes officiant and prosecco). The reflective pillars create infinite, magical depth in every frame.</p>
      <p><strong>Elopement package:</strong> intimate ceremony for 2–10 guests, including garden booking, celebrant, and a small feast for $650.</p>
    `,
    cta: 'Inquire about wedding booking',
  },
  events: {
    title: 'Bespoke Celebrations & Private Events',
    body: `
      <div class="exp-badge">Birthdays · Anniversaries · Galas · Reunions</div>
      <p><strong>Turn any occasion into an unforgettable safari-style soirée.</strong> At Musasa Hills, we host intimate to mid-sized gatherings (up to 60 guests) with a touch of wilderness elegance.</p>
      <div class="exp-tags">
        <span class="exp-tag">Milestone Birthdays</span>
        <span class="exp-tag">Chef's Table Dinners</span>
        <span class="exp-tag">Corporate Sundowners</span>
        <span class="exp-tag">Candlelit Receptions</span>
      </div>
      <p>Work with our events coordinator to curate menus — from bush braais to plant-based feasts, plus live acoustic music or DJ upon request.</p>
      <div class="exp-highlight">Contact us for a custom quote · No fixed venue hire fee for small gatherings</div>
      <p><strong>Special add-ons:</strong> bonfire with s'mores, traditional Zimbabwean drumming circle, or a stargazing telescope experience.</p>
    `,
    cta: 'Contact events team',
  },
};

export default function MenuPage() {
  const navigate = useNavigate();
  const { loginWithPin } = useAuth();
  const [showPinPopup, setShowPinPopup] = useState(false);
  const [staffPin, setStaffPin] = useState('');
  const [staffError, setStaffError] = useState('');
  const [activeModal, setActiveModal] = useState(null);

  function handleStaffSubmit() {
    const result = loginWithPin(staffPin);
    if (result.ok) {
      setShowPinPopup(false);
      setStaffPin('');
      setStaffError('');
      navigate('/staff');
    } else {
      setStaffError(result.message);
    }
  }

  function openPinPopup() {
    setStaffPin('');
    setStaffError('');
    setShowPinPopup(true);
  }

  function closePinPopup() {
    setShowPinPopup(false);
    setStaffPin('');
    setStaffError('');
  }

  function openModal(key) {
    setActiveModal(key);
  }

  function closeModal() {
    setActiveModal(null);
  }

  const expData = activeModal ? EXP_CONTENT[activeModal] : null;

  return (
    <div className="static-page menu-page">
      <div className="menu-hero-logo">
        <Link to="/about"><img src="./assets/logos/Musasa Hills Logo White Badge.png" alt="Musasa Hills" /></Link>
      </div>

      <div className="exp-cards">
        <div className="exp-card" onClick={() => openModal('activities')}>
          <Icon name="zap" size={18} />
          <div className="exp-card-text">
            <div className="exp-card-title">Lawn Games & Activities</div>
            <div className="exp-card-sub">20+ games • Croquet • Giant Jenga • More</div>
          </div>
        </div>

        <div className="exp-card" onClick={() => openModal('garden')}>
          <Icon name="tree" size={18} />
          <div className="exp-card-text">
            <div className="exp-card-title">The Garden Escape</div>
            <div className="exp-card-sub">Day entry: $5 ($2 kids) • Lunch, drinks, swim</div>
          </div>
        </div>

        <div className="exp-card" onClick={() => openModal('weddings')}>
          <Icon name="heart" size={18} />
          <div className="exp-card-text">
            <div className="exp-card-title">Wedding & Elopement</div>
            <div className="exp-card-sub">Private garden photography • Mirrored monoliths</div>
          </div>
        </div>

        <div className="exp-card" onClick={() => openModal('events')}>
          <Icon name="calendar" size={18} />
          <div className="exp-card-text">
            <div className="exp-card-title">Celebrations & Events</div>
            <div className="exp-card-sub">Birthdays • Dinners • Bespoke gatherings</div>
          </div>
        </div>
      </div>

      {MENU_ITEMS.map(item => (
        <Link key={item.to} to={item.to} className="menu-item">
          <Icon name={item.icon} size={18} />
          <span>{item.label}</span>
        </Link>
      ))}

      <div className="menu-divider" />

      <button className="menu-item menu-item-staff" onClick={openPinPopup}>
        <Icon name="log-in" size={18} />
        <span>Staff</span>
        <Icon name="lock" size={14} className="menu-item-lock" />
      </button>

      {showPinPopup && (
        <div className="pin-popup-overlay" onClick={closePinPopup}>
          <div className="pin-popup" onClick={e => e.stopPropagation()}>
            <button className="pin-popup-close" onClick={closePinPopup}>
              <Icon name="x" size={16} />
            </button>
            <p className="pin-popup-title">Staff Access</p>
            <p className="pin-popup-subtitle">Enter the staff password to continue</p>
            <input
              className="staff-pin-input"
              type="password"
              maxLength={4}
              placeholder="Password"
              value={staffPin}
              onChange={e => setStaffPin(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleStaffSubmit(); }}
              autoFocus
            />
            {staffError && <p className="staff-pin-error">{staffError}</p>}
            <button className="pin-popup-submit" onClick={handleStaffSubmit} disabled={staffPin.length !== 4}>
              Unlock Dashboard
            </button>
          </div>
        </div>
      )}

      {/* Experience Modal */}
      <div className={`exp-modal-overlay ${activeModal ? 'exp-modal-open' : ''}`} onClick={closeModal}>
        <div className="exp-modal" onClick={e => e.stopPropagation()}>
          <div className="exp-modal-header">
            <h3 className="exp-modal-title">{expData?.title}</h3>
            <button className="exp-modal-close" onClick={closeModal}>✕</button>
          </div>
          <div className="exp-modal-body" dangerouslySetInnerHTML={{ __html: expData?.body || '' }} />
          <button className="exp-modal-cta" onClick={() => { closeModal(); }}>
            {expData?.cta}
          </button>
          <p className="exp-modal-footnote">Tap to inquire — our team will reach out via WhatsApp/email</p>
        </div>
      </div>
    </div>
  );
}
