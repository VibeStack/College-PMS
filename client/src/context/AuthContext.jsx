import { createContext, useContext, useState, useCallback } from "react";
import axios from "axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);

  const rawApiUrl = import.meta.env.VITE_API_URL || "http://localhost:8000/api/v1";
  const API_URL = rawApiUrl.endsWith("/") ? rawApiUrl.slice(0, -1) : rawApiUrl;

  const checkAuth = useCallback(async () => {
    if (authChecked && user) return user;

    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/user/profile`, {
        withCredentials: true,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.data?.success && response.data?.data) {
        setUser(response.data.data);
        setAuthChecked(true);
        return response.data.data;
      } else {
        setUser(null);
        setAuthChecked(true);
        return null;
      }
    } catch {
      setUser(null);
      setAuthChecked(true);
      return null;
    } finally {
      setLoading(false);
    }
  }, [API_URL, authChecked, user]);

  const login = useCallback(
    async (credentials) => {
      try {
        setLoading(true);
        const { data: response } = await axios.post(
          `${API_URL}/auth/login`,
          credentials,
          {
            withCredentials: true,
            headers: {
              Accept: "application/json",
            },
          },
        );

        if (response?.success && response?.data) {
          setUser(response.data);
          setAuthChecked(true);
        }
        return response;
      } finally {
        setLoading(false);
      }
    },
    [API_URL],
  );

  const logout = useCallback(async () => {
    try {
      await axios.post(
        `${API_URL}/auth/logout`,
        {},
        {
          withCredentials: true,
          headers: {
            Accept: "application/json",
          },
        },
      );
    } catch {
      // Ignored for clean client logout
    } finally {
      setUser(null);
      setAuthChecked(false);
    }
  }, [API_URL]);

  const refreshUser = useCallback(async () => {
    setAuthChecked(false);
    return checkAuth();
  }, [checkAuth]);

  const value = {
    user,
    loading,
    authChecked,
    checkAuth,
    login,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export default AuthContext;
