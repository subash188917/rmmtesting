import { createContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState({
    user: null,
    loading: true,
    error: null
  });
  const navigate = useNavigate();

  const checkAuthStatus = useCallback(async () => {
    try {
      setAuthState(prev => ({ ...prev, loading: true, error: null }));
      const { data } = await api.get('/users/profile');

      if (!data?.user) throw new Error('Invalid user data');

      setAuthState({
        user: data.user,
        loading: false,
        error: null
      });
      return true;
    } catch (error) {
      setAuthState({
        user: null,
        loading: false,
        error: error.response?.data?.message || 'Session expired'
      });

      localStorage.removeItem('token'); // Clear token on failure

      if (window.location.pathname !== '/login') {
        navigate('/login', { state: { from: window.location.pathname } });
      }
      return false;
    }
  }, [navigate]);

  const login = async (credentials) => {
    try {
      setAuthState(prev => ({ ...prev, loading: true }));
      const { data } = await api.post('/auth/login', credentials);

      if (!data?.user || !data?.token) throw new Error('Login failed - no user data');

      localStorage.setItem('token', data.token); // Store token

      await checkAuthStatus(); // Refresh user state
      return { success: true };
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        loading: false,
        error: error.response?.data?.message || 'Invalid credentials'
      }));
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed'
      };
    }
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      localStorage.removeItem('token'); // Clear token
      setAuthState({
        user: null,
        loading: false,
        error: null
      });
      navigate('/login');
    }
  };

  useEffect(() => {
    const initializeAuth = async () => {
      const isAuthenticated = await checkAuthStatus();

      if (isAuthenticated && window.location.pathname === '/login') {
        const from = location.state?.from || '/';
        navigate(from, { replace: true });
      }
    };

    initializeAuth();
  }, [checkAuthStatus, navigate]);

  return (
    <AuthContext.Provider value={{
      ...authState,
      login,
      logout,
      checkAuthStatus,
      isAuthenticated: !!authState.user
    }}>
      {children}
    </AuthContext.Provider>
  );
};
