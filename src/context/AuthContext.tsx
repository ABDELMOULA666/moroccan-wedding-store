import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

interface AdminAuth {
  isSetup: boolean;
  pinHash: string;
  email: string;
  attempts: number;
  lockoutUntil: number;
}

interface AuthContextType {
  isAuthenticated: boolean;
  isSetup: boolean;
  authEmail: string;
  login: (pin: string) => Promise<boolean>;
  setup: (pin: string, email: string) => Promise<void>;
  changePin: (oldPin: string, newPin: string) => Promise<boolean>;
  logout: () => void;
  isLockedOut: boolean;
  lockoutRemaining: number;
  remainingAttempts: number;
  getRecoveryHint: () => string;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Simple hash function (for frontend PIN protection)
async function hashPin(pin: string): Promise<string> {
  const encoder = new TextEncoder();
  const salted = `bilal_style_salt_2024_${pin}_secure`;
  const data = encoder.encode(salted);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

function getAuth(): AdminAuth {
  try {
    const saved = localStorage.getItem('bilalStyleAuth');
    if (saved) return JSON.parse(saved);
  } catch {}
  return { isSetup: false, pinHash: '', email: '', attempts: 0, lockoutUntil: 0 };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AdminAuth>(getAuth);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [lockoutRemaining, setLockoutRemaining] = useState(0);

  useEffect(() => {
    localStorage.setItem('bilalStyleAuth', JSON.stringify(auth));
  }, [auth]);

  // Lockout countdown timer
  useEffect(() => {
    if (auth.lockoutUntil > Date.now()) {
      const interval = setInterval(() => {
        const remaining = Math.max(0, Math.ceil((auth.lockoutUntil - Date.now()) / 1000));
        setLockoutRemaining(remaining);
        if (remaining <= 0) {
          setAuth(prev => ({ ...prev, attempts: 0, lockoutUntil: 0 }));
          setLockoutRemaining(0);
        }
      }, 1000);
      return () => clearInterval(interval);
    }
    setLockoutRemaining(0);
  }, [auth.lockoutUntil]);

  const isLockedOut = auth.lockoutUntil > Date.now();
  const remainingAttempts = Math.max(0, 5 - auth.attempts);

  const login = useCallback(async (pin: string): Promise<boolean> => {
    if (isLockedOut) return false;
    if (pin.length !== 6) return false;

    const hash = await hashPin(pin);
    if (hash === auth.pinHash) {
      setIsAuthenticated(true);
      setAuth(prev => ({ ...prev, attempts: 0, lockoutUntil: 0 }));
      return true;
    } else {
      const newAttempts = auth.attempts + 1;
      const shouldLock = newAttempts >= 5;
      setAuth(prev => ({
        ...prev,
        attempts: newAttempts,
        lockoutUntil: shouldLock ? Date.now() + 5 * 60 * 1000 : 0, // 5 min lockout
      }));
      return false;
    }
  }, [auth, isLockedOut]);

  const setup = useCallback(async (pin: string, email: string) => {
    const hash = await hashPin(pin);
    setAuth({ isSetup: true, pinHash: hash, email, attempts: 0, lockoutUntil: 0 });
    setIsAuthenticated(true);
  }, []);

  const changePin = useCallback(async (oldPin: string, newPin: string): Promise<boolean> => {
    const oldHash = await hashPin(oldPin);
    if (oldHash !== auth.pinHash) return false;
    const newHash = await hashPin(newPin);
    setAuth(prev => ({ ...prev, pinHash: newHash }));
    return true;
  }, [auth.pinHash]);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
  }, []);

  const getRecoveryHint = useCallback(() => {
    if (!auth.email) return '';
    const [user, domain] = auth.email.split('@');
    if (!domain) return '';
    const masked = user.length > 2
      ? user[0] + '***' + user[user.length - 1] + '@' + domain
      : '***@' + domain;
    return masked;
  }, [auth.email]);

  return (
    <AuthContext.Provider value={{
      isAuthenticated, isSetup: auth.isSetup, authEmail: auth.email,
      login, setup, changePin, logout, isLockedOut, lockoutRemaining,
      remainingAttempts, getRecoveryHint
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
