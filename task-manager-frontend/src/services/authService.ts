import type { AuthResponse, LoginRequest, RegisterRequest } from "../types";
import api from "./api";

// ============================================
// AUTH SERVICE
// Alle Authentication-bezogenen API Calls
// ============================================

export const authService = {
    // LOGIN
    login: async (credentials: LoginRequest): Promise<AuthResponse> => {
        const response = await api.post<AuthResponse>('/auth/login', credentials);

        // Token und User-Daten im localStorage speichern
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data));

        return response.data;
    },

    // REGISTER
    register: async (data: RegisterRequest): Promise<AuthResponse> => {
        const response = await api.post<AuthResponse>('/auth/register', data);

        // Token und User-Daten im localStorage speichern
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data));

        return response.data;
    },

    // LOGOUT
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    // GET CURRENT USER
    getCurrentUser: (): AuthResponse | null => {
        const userStr = localStorage.getItem('user');
        if(!userStr) return null;

        try {
            return JSON.parse(userStr);
        } catch {
            return null;
        }
    },

    // CHECK IF LOGGED IN
    isAuthenticated: (): boolean => {
        const token = localStorage.getItem('token');
        return !!token;
    }
}