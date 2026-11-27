import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import * as authService from "../services/authService";
import { tokenStorage } from "../services/tokenStorage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => (tokenStorage.getAccess() ? tokenStorage.getUser() : null));

  // The API layer fires this event when a refresh token is no longer valid.
  useEffect(() => {
    const onForcedLogout = () => setUser(null);
    window.addEventListener("sinfotech:logout", onForcedLogout);
    return () => window.removeEventListener("sinfotech:logout", onForcedLogout);
  }, []);

  const login = useCallback(async (username, password) => {
    setUser(await authService.login(username, password));
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, isAuthenticated: !!user, login, logout }), [user, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside <AuthProvider>");
  return context;
}
