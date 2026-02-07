// Custom hook for authentication state management
"use client";
import { useState, useEffect } from 'react';
import { authUtils } from '../lib/api';

export default function useAuth() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check authentication status on mount
    const checkAuth = () => {
      const authenticated = authUtils.isAuthenticated();
      setIsLoggedIn(authenticated);
      
      if (authenticated) {
        // You can decode token to get user info if needed
        // For now, just set a basic user state
        setUser({ token: authUtils.getToken() });
      }
      
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = (userData, token) => {
    setUser(userData);
    setIsLoggedIn(true);
    authUtils.storeToken(token);
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    authUtils.removeToken();
  };

  return {
    isLoggedIn,
    user,
    loading,
    login,
    logout,
  };
}
