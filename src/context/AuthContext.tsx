"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import * as authService from "@/services/authService";

interface AuthContextValue {
  token: string | null;
  ready: boolean; // false until localStorage has been checked
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const STORAGE_KEY = "fakestore_token";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  // Restore the session after the first render (localStorage is browser-only)
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setToken(localStorage.getItem(STORAGE_KEY));
    } catch {
      /* storage unavailable */
    }
    setReady(true);
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    const { token } = await authService.login(username, password);
    try {
      localStorage.setItem(STORAGE_KEY, token);
    } catch {
      /* storage unavailable: session lasts until reload */
    }
    setToken(token);
  }, []);

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setToken(null);
  }, []);

  return (
    <AuthContext.Provider value={{ token, ready, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
