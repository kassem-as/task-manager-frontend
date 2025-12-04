// ============================================
// AUTH TYPES
// ============================================

export interface LoginRequest {
    username: string;
    password: string;
}

export interface RegisterRequest {
    username: string;
    email: string;
    password: string;
}

export interface AuthResponse {
    token: string;
    type: string;
    id: number;
    username: string;
    email: string;
    role: string;
}

// ============================================
// TASK TYPES
// ============================================

export interface TaskRequest {
    title: string;
    description: string;
    completed: boolean;
    categoryId: number | null;
}

export interface TaskResponse {
    id: number;
    title: string;
    description: string;
    completed: boolean;
    createdAt: string;
    categoryName: string | null;
}

// ============================================
// CATEGORY TYPES
// ============================================

export interface CategoryRequest {
  name: string;
  description: string;
}

export interface CategoryResponse {
  id: number;
  name: string;
  description: string;
  taskCount: number;
}

// ============================================
// USER TYPE
// ============================================

export interface User {
  id: number;
  username: string;
  email: string;
  role: string;
}

// ============================================
// ERROR RESPONSE vom Backend
// ============================================

export interface ErrorResponse {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  validationErrors?: Record<string, string>;
}
