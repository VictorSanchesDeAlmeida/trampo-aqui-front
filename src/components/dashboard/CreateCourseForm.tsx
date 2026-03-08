'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/context/AuthContext';
import { courseService } from '@/services';
import { UserRole } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2 } from 'lucide-react';

const createCourseSchema = z.object({
  title: z.string().min(3, 'Título deve ter pelo menos 3 caracteres').max(255, 'Título muito longo'),
  description: z.string().min(10, 'Descrição deve ter pelo menos 10 caracteres').max(500, 'Descrição muito longa'),
  link: z.string().url('Link deve ser uma URL válida').max(255, 'Link muito longo'),
});

type CreateCourseFormData = z.infer<typeof createCourseSchema>;

interface CreateCourseFormProps {
  onCancel: () => void;
  onSuccess?: () => void;
}

export function CreateCourseForm({ onCancel, onSuccess }: CreateCourseFormProps) {
  const { user, hasRole } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Verificar se o usuário tem permissão e empresa para criar cursos
  if (!hasRole(UserRole.COMPANY)) {
    return (
      <Alert variant="destructive">
        <AlertDescription>
          Apenas usuários empresariais podem criar cursos. 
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
          Você precisa estar associado a uma empresa para criar cursos.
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
  } = useForm<CreateCourseFormData>({
    resolver: zodResolver(createCourseSchema),
  });

  const onSubmit = async (data: CreateCourseFormData) => {
    if (!user || !user.company) {
      setError('Você precisa estar associado a uma empresa para criar cursos.');
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      await courseService.create({
        ...data,
        companyId: user.company.id,
      });

      reset();
      onSuccess?.();
      onCancel();
    } catch (err: unknown) {
      const errorResponse = (err as { response?: { data?: { message?: string | string[] }, status?: number } })?.response;
      const message = errorResponse?.data?.message || 'Erro ao criar curso';
      
      if (errorResponse?.status === 401 || errorResponse?.status === 403) {
        setError('Você não tem permissão para criar cursos. Verifique se sua conta está configurada como empresa.');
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
        <Label htmlFor="title">Título do Curso</Label>
        <Input
          id="title"
          placeholder="Ex: Curso de React Avançado"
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
          placeholder="Descreva o curso, conteúdo programático e objetivos..."
          rows={4}
          {...register('description')}
          disabled={isLoading}
        />
        {errors.description && (
          <p className="text-sm text-destructive">{errors.description.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="link">Link do Curso</Label>
        <Input
          id="link"
          type="url"
          placeholder="https://meusite.com/curso"
          {...register('link')}
          disabled={isLoading}
        />
        {errors.link && (
          <p className="text-sm text-destructive">{errors.link.message}</p>
        )}
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Criar Curso
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}