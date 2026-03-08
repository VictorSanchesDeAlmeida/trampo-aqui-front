import { httpClient } from '@/lib/http-client';
import type { 
  Company,
  CreateCompanyRequest,
  ApiResponse 
} from '@/types';

export class CompanyService {
  static async create(companyData: CreateCompanyRequest, token?: string): Promise<ApiResponse> {
    const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
    const response = await httpClient.post<ApiResponse>('/companies', companyData, headers);
    return response.data;
  }

  static async getAll(): Promise<Company[]> {
    const response = await httpClient.get<ApiResponse<Company[]>>('/companies');
    return response.data.data || [];
  }

  static async getById(id: string): Promise<Company> {
    const response = await httpClient.get<ApiResponse<Company>>(`/companies/${id}`);
    return response.data.data!;
  }
}

export const companyService = CompanyService;