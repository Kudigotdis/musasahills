import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STAFF_KEY = 'musasa-staff-session';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [staff, setStaff] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem(STAFF_KEY);
    if (raw) {
      try { setStaff(JSON.parse(raw)); } catch { localStorage.removeItem(STAFF_KEY); }
    }
  }, []);

  const value = useMemo(() => ({
    staff,
    isAuthenticated: Boolean(staff),
    loginWithPin(pin) {
      if (pin !== '1234') return { ok: false, message: 'Invalid password' };
      const session = { name: 'Staff', role: 'admin', loggedInAt: new Date().toISOString() };
      setStaff(session);
      localStorage.setItem(STAFF_KEY, JSON.stringify(session));
      return { ok: true };
    },
    logout() {
      setStaff(null);
      localStorage.removeItem(STAFF_KEY);
    }
  }), [staff]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
