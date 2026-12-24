import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { AuthContext, type AuthUser } from './authTypes';

interface RegistrationDetails {
  fullName: string;
  email: string;
  password: string;
  sectorId: string;
  role: 'member' | 'leader';
  inviteCode?: string;
}

interface AuthResponse {
  token?: string;
  user?: AuthUser;
  error?: string;
}

const tokenStorageKey = 'scout.auth.token';
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';

class AuthRequestError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
    this.name = 'AuthRequestError';
  }
}

async function requestAuth(path: string, payload?: object, token?: string): Promise<AuthResponse> {
  let response: Response;
  try {
    response = await fetch(`${apiUrl}${path}`, {
      method: payload ? 'POST' : 'GET',
      headers: {
        ...(payload ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      ...(payload ? { body: JSON.stringify(payload) } : {}),
    });
  } catch {
    throw new Error('تعذر الاتصال بخادم الحسابات. تأكد أن API يعمل.');
  }

  const result = await response.json() as AuthResponse;
  if (!response.ok) throw new AuthRequestError(result.error || 'تعذر إكمال الطلب.', response.status);
  return result;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  const verifySession = useCallback(async (storedToken: string) => {
    setLoading(true);
    setAuthError(null);
    try {
      const response = await requestAuth('/api/auth/me', undefined, storedToken);
      if (!response.user) throw new Error('تعذر التحقق من بيانات الحساب.');
      setToken(storedToken);
      setUser(response.user);
    } catch (error) {
      if (error instanceof AuthRequestError && error.status === 401) {
        localStorage.removeItem(tokenStorageKey);
        setToken(null);
        setUser(null);
      } else {
        setToken(storedToken);
        setUser(null);
        setAuthError(error instanceof Error ? error.message : 'تعذر التحقق من الجلسة.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const storedToken = localStorage.getItem(tokenStorageKey);
    if (!storedToken) {
      setLoading(false);
      return;
    }

    void verifySession(storedToken);
  }, [verifySession]);

  const retrySession = useCallback(async () => {
    const storedToken = localStorage.getItem(tokenStorageKey);
    if (!storedToken) {
      setToken(null);
      setUser(null);
      setAuthError(null);
      setLoading(false);
      return;
    }
    await verifySession(storedToken);
  }, [verifySession]);

  async function establishSession(path: string, payload: object) {
    const response = await requestAuth(path, payload);
    if (!response.token || !response.user) throw new Error('استجابة تسجيل الدخول غير مكتملة.');
    localStorage.setItem(tokenStorageKey, response.token);
    setToken(response.token);
    setUser(response.user);
    setAuthError(null);
  }

  async function login(email: string, password: string) {
    await establishSession('/api/auth/login', { email, password });
  }

  async function register(details: RegistrationDetails) {
    await establishSession('/api/auth/register', details);
  }

  function logout() {
    localStorage.removeItem(tokenStorageKey);
    setToken(null);
    setUser(null);
    setAuthError(null);
  }

  return (
    <AuthContext.Provider value={{ token, user, loading, authError, retrySession, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}