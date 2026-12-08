import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import authService from '@/services/authService';
import { storage } from '@/utils/storage';
import { STORAGE_KEYS } from '@/utils/constants';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => storage.get(STORAGE_KEYS.user, null));
  const [token, setToken] = useState(() => storage.get(STORAGE_KEYS.token, null));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const persistSession = useCallback(({ token: nextToken, user: nextUser }) => {
    storage.set(STORAGE_KEYS.token, nextToken);
    storage.set(STORAGE_KEYS.user, nextUser);
    setToken(nextToken);
    setUser(nextUser);
  }, []);

  const login = useCallback(
    async (credentials) => {
      setLoading(true);
      setError(null);
      try {
        const session = await authService.login(credentials);
        persistSession(session);
        return session.user;
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [persistSession],
  );

  const register = useCallback(
    async (payload) => {
      setLoading(true);
      setError(null);
      try {
        const session = await authService.register(payload);
        persistSession(session);
        return session.user;
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [persistSession],
  );

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      storage.remove(STORAGE_KEYS.token);
      storage.remove(STORAGE_KEYS.user);
      setToken(null);
      setUser(null);
    }
  }, []);

  const updateUser = useCallback((patch) => {
    setUser((previous) => {
      const next = { ...previous, ...patch };
      storage.set(STORAGE_KEYS.user, next);
      return next;
    });
  }, []);

  const addXp = useCallback(
    (amount) => {
      if (!amount) return;
      setUser((previous) => {
        if (!previous) return previous;
        const next = { ...previous, xp: (previous.xp ?? 0) + amount };
        storage.set(STORAGE_KEYS.user, next);
        return next;
      });
    },
    [],
  );

  useEffect(() => {
    setError(null);
  }, [token]);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      loading,
      error,
      login,
      register,
      logout,
      updateUser,
      addXp,
    }),
    [user, token, loading, error, login, register, logout, updateUser, addXp],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth deve ser usado dentro de <AuthProvider>.');
  return context;
}

export default AuthContext;
