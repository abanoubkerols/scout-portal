import { useEffect, useState, type ReactNode } from 'react';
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
  if (!response.ok) throw new Error(result.error || 'تعذر إكمال الطلب.');
  return result;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem(tokenStorageKey);
    if (!storedToken) {
      setLoading(false);
      return;
    }

    setToken(storedToken);
    requestAuth('/api/auth/me', undefined, storedToken)
      .then((response) => setUser(response.user ?? null))
      .catch(() => {
        localStorage.removeItem(tokenStorageKey);
        setToken(null);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  async function establishSession(path: string, payload: object) {
    const response = await requestAuth(path, payload);
    if (!response.token || !response.user) throw new Error('استجابة تسجيل الدخول غير مكتملة.');
    localStorage.setItem(tokenStorageKey, response.token);
    setToken(response.token);
    setUser(response.user);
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
  }

  return (
    <AuthContext.Provider value={{ token, user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}