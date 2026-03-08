export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  statusCode: number;
  data: {
    user: {
      id: string;
      email: string;
      roleId: number;
    };
    company?: {
      id: string;
      name: string;
    };
    token: string;
  };
}

export interface RegisterRequest {
  name: string;
  email: string;
  document: string;
  birthDate: string;
  password: string;
  roleId: number;
}

export interface AuthResponse {
  message: string;
  statusCode: number;
  data: {
    user: {
      id: string;
      name: string;
      email: string;
      roleId: number;
    };
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  document: string;
  birthDate: string;
  roleId: number;
  createdAt: string;
}

export enum UserRole {
  ADMIN = 1,
  USER = 2,
  COMPANY = 3,
}