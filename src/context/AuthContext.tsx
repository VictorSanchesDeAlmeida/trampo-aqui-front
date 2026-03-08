'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import jwt_decode from 'jwt-decode';
import Cookies from 'js-cookie';
import { UserRole } from '@/types';

interface DecodedToken {
  sub: string; // user id
  email: string;
  roleId: number;
  iat: number;
  exp: number;
}

interface AuthUser {
  id: string;
  email: string;
  roleId: UserRole;
}

interface AuthContextData {
  user: AuthUser | null;
  loading: boolean;
  login: (token: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
  hasRole: (role: UserRole) => boolean;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = Cookies.get('token');
    
    if (token) {
      try {
        const decoded: DecodedToken = jwt_decode(token);
        
        // Verificar se o token não expirou
        const currentTime = Date.now() / 1000;
        if (decoded.exp < currentTime) {
          Cookies.remove('token');
          setUser(null);
        } else {
          setUser({
            id: decoded.sub,
            email: decoded.email,
            roleId: decoded.roleId,
          });
        }
      } catch (error) {
        console.error('Erro ao decodificar token:', error);
        Cookies.remove('token');
        setUser(null);
      }
    }
    
    setLoading(false);
  }, []);

  const login = (token: string) => {
    try {
      const decoded: DecodedToken = jwt_decode(token);
      const currentTime = Date.now() / 1000;
      
      if (decoded.exp < currentTime) {
        throw new Error('Token expirado');
      }

      Cookies.set('token', token, {
        expires: new Date(decoded.exp * 1000),
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax'
      });

      setUser({
        id: decoded.sub,
        email: decoded.email,
        roleId: decoded.roleId,
      });
    } catch (error) {
      console.error('Erro ao fazer login:', error);
      throw error;
    }
  };

  const logout = () => {
    Cookies.remove('token');
    setUser(null);
  };

  const hasRole = (role: UserRole): boolean => {
    return user?.roleId === role;
  };

  const value: AuthContextData = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
    hasRole,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};