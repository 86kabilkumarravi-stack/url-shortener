import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getMe, loginUser, logoutUser, registerUser } from '@/api/auth.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const boot = async () => {
      const token = localStorage.getItem('accessToken');
      if (!token) {
        setBooting(false);
        return;
      }

      try {
        const response = await getMe();
        setUser(response.data.user);
      } catch (_error) {
        localStorage.removeItem('accessToken');
      } finally {
        setBooting(false);
      }
    };

    boot();
  }, []);

  const login = async (payload) => {
    const response = await loginUser(payload);
    localStorage.setItem('accessToken', response.data.token);
    setUser(response.data.user);
  };

  const register = async (payload) => {
    const response = await registerUser(payload);
    localStorage.setItem('accessToken', response.data.token);
    setUser(response.data.user);
  };

  const logout = async () => {
    try {
      await logoutUser();
    } catch (_error) {
      // Stateless JWT logout is client-side; still clear local credentials.
    }
    localStorage.removeItem('accessToken');
    setUser(null);
  };

  const value = useMemo(() => ({
    user,
    booting,
    isAuthenticated: Boolean(user),
    login,
    register,
    logout
  }), [user, booting]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
