'use client';

import { useState, useEffect } from 'react';
import { courseService } from '@/services';
import type { Course, SearchParams } from '@/types';

export function useCourses(params?: SearchParams) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await courseService.getAll(params);
        setCourses(response.data.items);
        setPagination(response.data.pagination);
      } catch (err) {
        setError('Erro ao carregar cursos');
        console.error('Erro ao carregar cursos:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [params?.page, params?.limit, params?.title, params?.companyId]);

  return {
    courses,
    loading,
    error,
    pagination,
    refetch: () => {
      const fetchCourses = async () => {
        try {
          setLoading(true);
          setError(null);
          const response = await courseService.getAll(params);
          setCourses(response.data.items);
          setPagination(response.data.pagination);
        } catch (err) {
          setError('Erro ao carregar cursos');
          console.error('Erro ao carregar cursos:', err);
        } finally {
          setLoading(false);
        }
      };
      fetchCourses();
    }
  };
}