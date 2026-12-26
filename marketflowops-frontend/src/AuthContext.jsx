import { createContext, useContext, useState } from 'react';
import * as api from './api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mfo_user'));
    } catch {
      return null;
    }
  });

  async function login(email, password) {
    const u = await api.login(email, password);
    localStorage.setItem('mfo_user', JSON.stringify(u));
    setUser(u);
  }

  function logout() {
    localStorage.removeItem('mfo_user');
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}