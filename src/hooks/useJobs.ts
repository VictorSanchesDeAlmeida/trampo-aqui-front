'use client';

import { useState, useEffect } from 'react';
import { jobService } from '@/services';
import type { Job, SearchParams } from '@/types';

export function useJobs(params?: SearchParams) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await jobService.getAll(params);
        setJobs(response.data.items);
        setPagination(response.data.pagination);
      } catch (err) {
        setError('Erro ao carregar vagas');
        console.error('Erro ao carregar vagas:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [params?.page, params?.limit, params?.title, params?.companyId]);

  return {
    jobs,
    loading,
    error,
    pagination,
    refetch: () => {
      const fetchJobs = async () => {
        try {
          setLoading(true);
          setError(null);
          const response = await jobService.getAll(params);
          setJobs(response.data.items);
          setPagination(response.data.pagination);
        } catch (err) {
          setError('Erro ao carregar vagas');
          console.error('Erro ao carregar vagas:', err);
        } finally {
          setLoading(false);
        }
      };
      fetchJobs();
    }
  };
}