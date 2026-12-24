import { createContext } from 'react';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: 'member' | 'leader';
  sectorId: string;
}

export interface AuthContextValue {
  token: string | null;
  user: AuthUser | null;
  loading: boolean;
  authError: string | null;
  retrySession: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  register: (details: {
    fullName: string;
    email: string;
    password: string;
    sectorId: string;
    role: 'member' | 'leader';
    inviteCode?: string;
  }) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);