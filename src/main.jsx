import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import './styles.css';
import { AuthProvider } from './auth/AuthContext';
import { SyncProvider } from './sync/SyncContext';
import { QueueProvider } from './sync/QueueContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <QueueProvider>
        <SyncProvider>
          <HashRouter>
            <App />
          </HashRouter>
        </SyncProvider>
      </QueueProvider>
    </AuthProvider>
  </React.StrictMode>
);

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
  });
}
