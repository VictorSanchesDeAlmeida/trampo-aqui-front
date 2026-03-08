import { httpClient } from "@/lib/http-client";
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  AuthResponse,
} from "@/types";

export class AuthService {
  static async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await httpClient.post<LoginResponse>(
      "/auth/login",
      credentials,
    );
    return response.data;
  }

  static async register(userData: RegisterRequest): Promise<AuthResponse> {
    const response = await httpClient.post<AuthResponse>("/users", userData);
    return response.data;
  }
}

export const authService = AuthService;
