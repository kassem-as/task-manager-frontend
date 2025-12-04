// ============================================
// CONTEXT TYPE DEFINITION
// ============================================

import { createContext } from "react";
import type { AuthResponse, LoginRequest, RegisterRequest } from "../types";

export interface AuthContextType {
  user: AuthResponse | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => void;
}

// ============================================
// CONTEXT ERSTELLEN
// ============================================

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);
