import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext(null);
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/auth';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const showNotification = (message, type = 'success') => {
    setToast({ message, type });
  };

  const closeNotification = () => {
    setToast({ message: '', type: 'success' });
  };

  // Sync token validation with backend on app start
  useEffect(() => {
    const fetchProfile = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(`${API_URL}/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (data.success) {
          setUser(data.user);
        } else {
          // Token is invalid/expired
          localStorage.removeItem('token');
          setToken(null);
          setUser(null);
        }
      } catch (err) {
        console.error('Failed to validate login profile:', err);
        // Clear token on connection fail to prevent block
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  const register = async (name, email, password, age) => {
    try {
      const res = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, age }),
      });
      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || 'Registration failed');
      }
      
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUser(data.user);
      showNotification('Account created successfully! Welcome to NutriFit.', 'success');
      return true;
    } catch (err) {
      showNotification(err.message, 'error');
      return false;
    }
  };

  const login = async (email, password, rememberMe) => {
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || 'Invalid email or password');
      }
      
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUser(data.user);
      showNotification('Logged in successfully!', 'success');
      return true;
    } catch (err) {
      showNotification(err.message, 'error');
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    showNotification('Logged out successfully!', 'success');
  };

  const requestPasswordReset = async (email) => {
    try {
      const res = await fetch(`${API_URL}/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || 'Failed to request reset URL');
      }

      showNotification('Reset URL generated! Copy it from browser console.', 'success');
      console.log('--- PASSWORD RESET SYSTEM ---');
      console.log('Generated Reset Link:', data.resetUrl);
      console.log('-----------------------------');
      return data.resetUrl;
    } catch (err) {
      showNotification(err.message, 'error');
      return null;
    }
  };

  const executePasswordReset = async (resetToken, newPassword) => {
    try {
      const res = await fetch(`${API_URL}/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: resetToken, password: newPassword }),
      });
      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || 'Failed to reset password');
      }
      
      showNotification('Password updated successfully! Please login.', 'success');
      return true;
    } catch (err) {
      showNotification(err.message, 'error');
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        toast,
        register,
        login,
        logout,
        requestPasswordReset,
        executePasswordReset,
        showNotification,
        closeNotification,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
