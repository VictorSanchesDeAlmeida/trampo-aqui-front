import { httpClient } from '@/lib/http-client';
import type { 
  Job,
  CreateJobRequest,
  PaginatedResponse,
  ApiResponse,
  SearchParams 
} from '@/types';

export class JobService {
  static async create(jobData: CreateJobRequest): Promise<ApiResponse> {
    const response = await httpClient.post<ApiResponse>('/jobs', jobData);
    return response.data;
  }

  static async getAll(params?: SearchParams): Promise<PaginatedResponse<Job>> {
    const response = await httpClient.get<PaginatedResponse<Job>>('/jobs', params);
    return response.data;
  }

  static async getById(id: string): Promise<Job> {
    const response = await httpClient.get<ApiResponse<Job>>(`/jobs/${id}`);
    return response.data.data!;
  }

  static async update(id: string, jobData: Partial<CreateJobRequest>): Promise<ApiResponse> {
    const response = await httpClient.put<ApiResponse>(`/jobs/${id}`, jobData);
    return response.data;
  }

  static async delete(id: string): Promise<ApiResponse> {
    const response = await httpClient.delete<ApiResponse>(`/jobs/${id}`);
    return response.data;
  }
}

export const jobService = JobService;