import { useEffect, useState } from 'react';
import Icon from './Icon';

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [show, setShow] = useState(false);
  const [installed, setInstalled] = useState(() => localStorage.getItem('musasa-installed') === 'true');

  useEffect(() => {
    function handler(e) {
      e.preventDefault();
      setDeferredPrompt(e);
      setShow(true);
    }
    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', () => {
      localStorage.setItem('musasa-installed', 'true');
      setInstalled(true);
      setShow(false);
    });
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  function install() {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then(() => setDeferredPrompt(null));
  }

  function dismiss() {
    setShow(false);
    localStorage.setItem('musasa-installed', 'dismissed');
  }

  if (!show || installed) return null;

  return (
    <div className="install-prompt">
      <div className="install-prompt-content">
        <img src="/logo.png" alt="" className="install-icon" />
        <div className="install-text">
          <strong>Install Musasa Hills</strong>
          <span>Get the app for offline access</span>
        </div>
        <button className="install-btn" onClick={install}>Install</button>
        <button className="install-dismiss" onClick={dismiss}><Icon name="x" size={16} /></button>
      </div>
    </div>
  );
}
