import axios, { AxiosInstance, AxiosResponse } from 'axios';
import Cookies from 'js-cookie';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333/v1';

class HttpClient {
  private instance: AxiosInstance;

  constructor() {
    this.instance = axios.create({
      baseURL: API_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Request interceptor
    this.instance.interceptors.request.use(
      (config) => {
        const token = Cookies.get('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.instance.interceptors.response.use(
      (response: AxiosResponse) => {
        return response;
      },
      (error) => {
        if (error.response?.status === 401) {
          // Apenas remove token e redireciona se for um erro de token inválido
          if (error.response?.data?.message?.includes?.('token') || 
              error.response?.data?.message?.includes?.('unauthorized') ||
              error.response?.data?.message?.includes?.('expired')) {
            Cookies.remove('token');
            Cookies.remove('user');
            if (typeof window !== 'undefined') {
              window.location.href = '/auth/login';
            }
          }
        }
        return Promise.reject(error);
      }
    );
  }

  async get<T>(url: string, params?: unknown): Promise<AxiosResponse<T>> {
    return this.instance.get(url, { params });
  }

  async post<T>(url: string, data?: unknown, customHeaders?: Record<string, string>): Promise<AxiosResponse<T>> {
    return this.instance.post(url, data, { headers: customHeaders });
  }

  async put<T>(url: string, data?: unknown): Promise<AxiosResponse<T>> {
    return this.instance.put(url, data);
  }

  async delete<T>(url: string): Promise<AxiosResponse<T>> {
    return this.instance.delete(url);
  }
}

export const httpClient = new HttpClient();