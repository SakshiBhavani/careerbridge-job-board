import { createContext, useContext, useEffect, useState } from "react";
import { authApi, getErrorMessage } from "../api/client";

const AuthContext = createContext(null);
const TOKEN_KEY = "careerbridge_token";
const USER_KEY = "careerbridge_user";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem(USER_KEY);
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(Boolean(localStorage.getItem(TOKEN_KEY)));

  const persistSession = (token, nextUser) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    setUser(nextUser);
  };

  const clearSession = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  };

  const refreshUser = async () => {
    if (!localStorage.getItem(TOKEN_KEY)) {
      setLoading(false);
      return null;
    }

    try {
      const { user: currentUser } = await authApi.me();
      localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
      setUser(currentUser);
      return currentUser;
    } catch (error) {
      clearSession();
      throw error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser().catch(() => null);
  }, []);

  const login = async (payload) => {
    const response = await authApi.login(payload);
    persistSession(response.token, response.user);
    return response.user;
  };

  const register = async (payload) => {
    const response = await authApi.register(payload);
    persistSession(response.token, response.user);
    return response.user;
  };

  const logout = () => {
    clearSession();
  };

  const saveProfile = async (payload) => {
    try {
      const { user: updatedUser } = await authApi.updateProfile(payload);
      localStorage.setItem(USER_KEY, JSON.stringify(updatedUser));
      setUser(updatedUser);
      return updatedUser;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
        refreshUser,
        saveProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
