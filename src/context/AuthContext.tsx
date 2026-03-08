"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import Cookies from "js-cookie";
import { UserRole } from "@/types";

interface AuthUser {
  id: string;
  email: string;
  roleId: UserRole;
  company?: {
    id: string;
    name: string;
  };
}

interface AuthContextData {
  user: AuthUser | null;
  loading: boolean;
  login: (token: string, user: AuthUser) => void;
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
    const initializeAuth = () => {
      const token = Cookies.get("token");
      const storedUser = Cookies.get("user");

      if (token && storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (error) {
          console.error("Erro ao recuperar dados do usuário:", error);
          Cookies.remove("token");
          Cookies.remove("user");
          setUser(null);
        }
      }

      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = (token: string, userData: AuthUser) => {
    try {
      // Armazena o token e os dados do usuário nos cookies
      Cookies.set("token", token, {
        expires: 7, // 7 dias
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
      });

      Cookies.set("user", JSON.stringify(userData), {
        expires: 7, // 7 dias
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
      });

      setUser(userData);
    } catch (error) {
      console.error("Erro ao fazer login:", error);
      throw error;
    }
  };

  const logout = () => {
    Cookies.remove("token");
    Cookies.remove("user");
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

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
