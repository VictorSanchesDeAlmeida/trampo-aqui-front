import { httpClient } from '@/lib/http-client';
import type { 
  Course,
  CreateCourseRequest,
  UpdateCourseRequest,
  PaginatedResponse,
  ApiResponse,
  SearchParams 
} from '@/types';

export class CourseService {
  static async create(courseData: CreateCourseRequest): Promise<ApiResponse> {
    const response = await httpClient.post<ApiResponse>('/courses', courseData);
    return response.data;
  }

  static async getAll(params?: SearchParams): Promise<PaginatedResponse<Course>> {
    const response = await httpClient.get<PaginatedResponse<Course>>('/courses', params);
    return response.data;
  }

  static async getById(id: string): Promise<Course> {
    const response = await httpClient.get<ApiResponse<Course>>(`/courses/${id}`);
    return response.data.data!;
  }

  static async update(id: string, courseData: UpdateCourseRequest): Promise<ApiResponse> {
    const response = await httpClient.put<ApiResponse>(`/courses/${id}`, courseData);
    return response.data;
  }

  static async delete(id: string): Promise<ApiResponse> {
    const response = await httpClient.delete<ApiResponse>(`/courses/${id}`);
    return response.data;
  }
}

export const courseService = CourseService;