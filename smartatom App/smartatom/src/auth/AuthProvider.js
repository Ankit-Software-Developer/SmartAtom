import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext(null);

const KEY = 'SMARTATOM_AUTH';

export function AuthProvider({ children }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null); // { id, name, email, token }

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) setUser(JSON.parse(raw));
      } catch (e) {
        // ignore
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const login = async ({ email, password }) => {
    // TODO: replace with your API call
    // const res = await fetch(...)

    // Mock success
    const session = {
      id: 'u1',
      name: 'Home Owner',
      email,
      token: 'mock-token',
    };

    setUser(session);
    await AsyncStorage.setItem(KEY, JSON.stringify(session));
    return true;
  };

  const register = async ({ name, email, password }) => {
    // TODO: replace with your API call
    // Mock success -> auto-login
    const session = {
      id: 'u1',
      name,
      email,
      token: 'mock-token',
    };
    setUser(session);
    await AsyncStorage.setItem(KEY, JSON.stringify(session));
    return true;
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem(KEY);
  };

  const forgotPassword = async ({ email }) => {
    // TODO: call API to send reset link/OTP
    return true;
  };

  const value = useMemo(
    () => ({ loading, user, login, register, logout, forgotPassword }),
    [loading, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
