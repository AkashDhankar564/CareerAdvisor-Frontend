// src/contexts/UserContext.jsx

import { createContext, useContext, useState } from 'react';
import { auth } from '../utils/api';

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(auth.getCurrentUser());
  const [loading, setLoading] = useState(false);

  const login = async (credentials) => {
  setLoading(true);
  try {
    const data = await auth.login(credentials);
    // api.js already saved user to localStorage, so just reload
    setUser(auth.getCurrentUser());
    return data;
  } finally {
    setLoading(false);
  }
};

const signup = async (userData) => {
  setLoading(true);
  try {
    const data = await auth.signup(userData);
    // Backend returns user info, but api doesn't save it → let api handle it? Or do here:
    const userInfo = {
      id: data.userId,
      name: userData.name,
      email: userData.email,
      role: userData.role
    };
    localStorage.setItem('currentUser', JSON.stringify(userInfo));
    setUser(userInfo);
    return data;
  } finally {
    setLoading(false);
  }
};
  const logout = () => {
    auth.logout();
    setUser(null);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);