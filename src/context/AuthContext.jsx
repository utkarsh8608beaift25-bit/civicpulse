import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);
const USERS_KEY = "civicpulseUsers";
const SESSION_KEY = "civicpulseSession";

function readJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }
  catch { return fallback; }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readJSON(SESSION_KEY, null));

  useEffect(() => {
    if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    else localStorage.removeItem(SESSION_KEY);
  }, [user]);

  function register({ name, email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const users = readJSON(USERS_KEY, []);
    if (users.some((item) => item.email === normalizedEmail)) {
      throw new Error("An account with this email already exists.");
    }
    const newUser = {
      id: globalThis.crypto?.randomUUID?.() || `user-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      // Demo only. Phase 8 will replace this local prototype with Firebase Auth.
      password,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    const publicUser = { id: newUser.id, name: newUser.name, email: newUser.email, createdAt: newUser.createdAt };
    setUser(publicUser);
    return publicUser;
  }

  function login({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const account = readJSON(USERS_KEY, []).find((item) => item.email === normalizedEmail && item.password === password);
    if (!account) throw new Error("Email or password is incorrect.");
    const publicUser = { id: account.id, name: account.name, email: account.email, createdAt: account.createdAt };
    setUser(publicUser);
    return publicUser;
  }

  function logout() { setUser(null); }
  function updateProfile(updates) {
    if (!user) return;
    const updated = { ...user, name: updates.name?.trim() || user.name };
    setUser(updated);
    const users = readJSON(USERS_KEY, []).map((item) => item.id === user.id ? { ...item, name: updated.name } : item);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  const value = useMemo(() => ({ user, isAuthenticated: Boolean(user), register, login, logout, updateProfile }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
