import React, { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

const LS_USER = "nm_user";
const LS_TOKEN = "nm_token";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(LS_USER);
    return raw ? JSON.parse(raw) : null;
  });

  const isAuthed = !!localStorage.getItem(LS_TOKEN);

  const login = ({ email, password }) => {
    // Demo: هر ایمیلی/پسوردی قبول
    const u = { id: crypto.randomUUID(), name: "User", email, role: "Admin" };
    localStorage.setItem(LS_USER, JSON.stringify(u));
    localStorage.setItem(LS_TOKEN, "demo_token");
    setUser(u);
  };

  const signup = ({ name, email, password }) => {
    const u = { id: crypto.randomUUID(), name, email, role: "Admin" };
    localStorage.setItem(LS_USER, JSON.stringify(u));
    localStorage.setItem(LS_TOKEN, "demo_token");
    setUser(u);
  };

  const logout = () => {
    localStorage.removeItem(LS_USER);
    localStorage.removeItem(LS_TOKEN);
    setUser(null);
  };

  const value = useMemo(() => ({
    user,
    isAuthed: !!user && isAuthed,
    login,
    signup,
    logout,
  }), [user, isAuthed]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
