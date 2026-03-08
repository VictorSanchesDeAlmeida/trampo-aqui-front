export interface Company {
  id: string;
  name: string;
  document: string;
  userId: string;
  createdAt?: string;
}

export interface CreateCompanyRequest {
  name: string;
  document: string;
  userId: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  companyId: string;
  company?: Company;
  createdAt?: string;
}

export interface CreateJobRequest {
  title: string;
  description: string;
  companyId: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  link: string;
  companyId: string;
  company?: Company;
  createdAt: string;
}

export interface CreateCourseRequest {
  title: string;
  description: string;
  link: string;
  companyId: string;
}

export interface UpdateCourseRequest {
  title?: string;
  description?: string;
  link?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  message: string;
  statusCode: number;
  data: {
    items: T[];
    pagination: PaginationMeta;
  };
}

export interface ApiResponse<T> {
  message: string;
  statusCode: number;
  data?: T;
}

export interface SearchParams {
  page?: number;
  limit?: number;
  title?: string;
  companyId?: string;
}