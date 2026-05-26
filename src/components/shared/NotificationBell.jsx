import { useState, useCallback } from 'react';
import Icon from './Icon';
import { isPushSupported, getPermission, subscribe, unsubscribe, isSubscribed, sendLocalNotification } from '../../lib/pushNotifications';

export default function NotificationBell({ onNewNotification }) {
  const [subbed, setSubbed] = useState(() => isSubscribed());
  const [menu, setMenu] = useState(false);

  const toggle = useCallback(async () => {
    if (subbed) {
      unsubscribe();
      setSubbed(false);
    } else {
      const r = await subscribe();
      if (r.ok) {
        setSubbed(true);
        sendLocalNotification('Notifications enabled', { body: 'You\'ll receive booking alerts and updates.' });
      }
    }
  }, [subbed]);

  const supported = isPushSupported();
  const perm = getPermission();

  return (
    <div className="notif-bell-wrapper">
      <button className="tool-btn" onClick={() => setMenu(p => !p)} title="Notifications">
        {perm === 'denied' ? <Icon name="bell-off" size={16} /> : <Icon name="bell" size={16} />}
      </button>
      {menu && (
        <div className="notif-menu">
          <div className="notif-menu-item" onClick={toggle}>
            {subbed ? '🔔 Notifications on' : '🔕 Enable notifications'}
          </div>
          {!supported && <div className="notif-menu-item" style={{ color: '#999' }}>Not supported on this device</div>}
        </div>
      )}
    </div>
  );
}
