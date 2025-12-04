// ============================================
// PROVIDER COMPONENT
// ============================================

import { useEffect, useState, type ReactNode } from "react";
import type { AuthResponse, LoginRequest, RegisterRequest } from "../types";
import { authService } from "../services/authService";
import { AuthContext } from "./AuthContext";

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<AuthResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Beim Start: Check ob User eingeloggt ist
  useEffect(() => {
    const initAuth = () => {
      const currentUser = authService.getCurrentUser();
      if (currentUser) {
        setUser(currentUser);
      }
      setIsLoading(false);
    };

    initAuth();
  }, []);

  // LOGIN FUNCTION
  const login = async (credentials: LoginRequest) => {
    const response = await authService.login(credentials);
    setUser(response);
  };

  // REGISTER FUNCTION
  const register = async (data: RegisterRequest) => {
    const response = await authService.register(data);
    setUser(response);
  };

  // LOGOUT FUNCTION
  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
