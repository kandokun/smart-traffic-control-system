import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (username, password) => {
    // In a real app we'd fetch to backend. Demostrating local flow for MVP without needing API running.
    if (username === 'admin' || username === 'operator' || username === 'analyst') {
      const role = username === 'admin' ? 'Super Admin' : username === 'operator' ? 'Traffic Control Operator' : 'Traffic Analyst';
      setUser({ username, role, token: 'mock-jwt' });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
