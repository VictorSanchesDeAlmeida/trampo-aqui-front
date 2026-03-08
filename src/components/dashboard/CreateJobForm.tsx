'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/context/AuthContext';
import { jobService } from '@/services';
import { UserRole } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2 } from 'lucide-react';

const createJobSchema = z.object({
  title: z.string().min(3, 'Título deve ter pelo menos 3 caracteres').max(255, 'Título muito longo'),
  description: z.string().min(10, 'Descrição deve ter pelo menos 10 caracteres').max(500, 'Descrição muito longa'),
});

type CreateJobFormData = z.infer<typeof createJobSchema>;

interface CreateJobFormProps {
  onCancel: () => void;
  onSuccess?: () => void;
}

export function CreateJobForm({ onCancel, onSuccess }: CreateJobFormProps) {
  const { user, hasRole } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Verificar se o usuário tem permissão e empresa para criar vagas
  if (!hasRole(UserRole.COMPANY)) {
    return (
      <Alert variant="destructive">
        <AlertDescription>
          Apenas usuários empresariais podem criar vagas. 
          <a href="/auth/register/empresa" className="underline ml-1">
            Cadastre-se como empresa
          </a>
        </AlertDescription>
      </Alert>
    );
  }

  if (!user?.company) {
    return (
      <Alert variant="destructive">
        <AlertDescription>
          Você precisa estar associado a uma empresa para criar vagas.
          <a href="/auth/register/empresa" className="underline ml-1">
            Cadastre sua empresa
          </a>
        </AlertDescription>
      </Alert>
    );
  }

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateJobFormData>({
    resolver: zodResolver(createJobSchema),
  });

  const onSubmit = async (data: CreateJobFormData) => {
    if (!user || !user.company) {
      setError('Você precisa estar associado a uma empresa para criar vagas.');
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      await jobService.create({
        ...data,
        companyId: user.company.id,
      });

      reset();
      onSuccess?.();
      onCancel();
    } catch (err: unknown) {
      const errorResponse = (err as { response?: { data?: { message?: string | string[] }, status?: number } })?.response;
      const message = errorResponse?.data?.message || 'Erro ao criar vaga';
      
      if (errorResponse?.status === 401 || errorResponse?.status === 403) {
        setError('Você não tem permissão para criar vagas. Verifique se sua conta está configurada como empresa.');
      } else if (errorResponse?.status === 404) {
        setError('Empresa não encontrada. Entre em contato com o suporte.');
      } else {
        setError(Array.isArray(message) ? message.join(', ') : message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-2">
        <Label htmlFor="title">Título da Vaga</Label>
        <Input
          id="title"
          placeholder="Ex: Desenvolvedor Frontend React"
          {...register('title')}
          disabled={isLoading}
        />
        {errors.title && (
          <p className="text-sm text-destructive">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descrição</Label>
        <Textarea
          id="description"
          placeholder="Descreva a vaga, requisitos e benefícios..."
          rows={4}
          {...register('description')}
          disabled={isLoading}
        />
        {errors.description && (
          <p className="text-sm text-destructive">{errors.description.message}</p>
        )}
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Criar Vaga
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}