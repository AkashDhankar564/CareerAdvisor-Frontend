import { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '../utils/api';

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = auth.getCurrentUser();
    if (storedUser) setUser(storedUser);
    setLoading(false);
  }, []);

  const login = async (data) => {
    const res = await auth.login(data);
    setUser(res.user);
    return res;
  };

  const signup = async (data) => {
    const res = await auth.signup(data);
    setUser(res.user);
    return res;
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
