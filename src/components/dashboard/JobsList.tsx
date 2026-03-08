'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { jobService } from '@/services';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Briefcase, Calendar, Trash2, Edit, Loader2 } from 'lucide-react';
import type { Job } from '@/types';

export function JobsList() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      fetchJobs();
    }
  }, [user]);

  const fetchJobs = async () => {
    if (!user || !user.company) return;

    try {
      setLoading(true);
      setError(null);
      
      // Buscar vagas da empresa do usuário
      const response = await jobService.getAll({
        companyId: user.company.id,
        limit: 50,
      });
      
      setJobs(response.data.items);
    } catch (err: unknown) {
      const errorMessage = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      const message = errorMessage || 'Erro ao carregar vagas';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (jobId: string) => {
    if (!confirm('Tem certeza que deseja excluir esta vaga?')) {
      return;
    }

    try {
      await jobService.delete(jobId);
      setJobs(jobs.filter(job => job.id !== jobId));
    } catch (err: unknown) {
      const errorMessage = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      const message = errorMessage || 'Erro ao excluir vaga';
      setError(message);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!user?.company) {
    return (
      <Alert>
        <AlertDescription>
          Você precisa estar associado a uma empresa para gerenciar vagas.
          <a href="/auth/register/empresa" className="underline ml-1">
            Cadastre sua empresa
          </a>
        </AlertDescription>
      </Alert>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="text-center py-12">
        <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">Nenhuma vaga cadastrada</h3>
        <p className="text-muted-foreground">
          Comece criando sua primeira vaga de emprego
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Badge variant="secondary">
          {jobs.length} {jobs.length === 1 ? 'vaga' : 'vagas'}
        </Badge>
      </div>

      <div className="grid gap-4">
        {jobs.map((job) => (
          <Card key={job.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="line-clamp-2">{job.title}</CardTitle>
                  {job.createdAt && (
                    <CardDescription className="flex items-center gap-1 mt-1">
                      <Calendar className="h-4 w-4" />
                      Publicado em {new Date(job.createdAt).toLocaleDateString('pt-BR')}
                    </CardDescription>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleDelete(job.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground line-clamp-3">
                {job.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}