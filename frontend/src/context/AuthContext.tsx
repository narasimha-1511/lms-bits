import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { api, setAuthToken, getMe, type AuthUser } from '../api/client';

const TOKEN_KEY = 'skillnest_token';

interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  isAuthenticated: boolean;
}

interface AuthContextValue extends AuthState {
  login: (token: string, user?: AuthUser) => void;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    loading: true,
    isAuthenticated: false,
  });

  const logout = useCallback(() => {
    setAuthToken(null);
    localStorage.removeItem(TOKEN_KEY);
    setState({ user: null, loading: false, isAuthenticated: false });
  }, []);

  const login = useCallback((token: string, user?: AuthUser) => {
    localStorage.setItem(TOKEN_KEY, token);
    setAuthToken(token);
    if (user) {
      setState({ user, loading: false, isAuthenticated: true });
    } else {
      setState((s) => ({ ...s, loading: true }));
    }
  }, []);

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setState({ user: null, loading: false, isAuthenticated: false });
      return;
    }
    setAuthToken(token);
    try {
      const user = await getMe();
      setState({ user, loading: false, isAuthenticated: true });
    } catch {
      logout();
    }
  }, [logout]);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setState((s) => ({ ...s, loading: false }));
      return;
    }
    setAuthToken(token);
    getMe()
      .then((user) => setState({ user, loading: false, isAuthenticated: true }))
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY);
        setState({ user: null, loading: false, isAuthenticated: false });
      });
  }, []);

  const value: AuthContextValue = {
    ...state,
    login,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
