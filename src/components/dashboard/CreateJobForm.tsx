'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/context/AuthContext';
import { jobService } from '@/services';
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
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateJobFormData>({
    resolver: zodResolver(createJobSchema),
  });

  const onSubmit = async (data: CreateJobFormData) => {
    if (!user) return;

    try {
      setIsLoading(true);
      setError(null);

      // Para simplificar, vou assumir que o usuário tem uma empresa
      // Em uma implementação real, você buscaria a empresa do usuário
      await jobService.create({
        ...data,
        companyId: user.id, // Temporário - seria o ID da empresa
      });

      reset();
      onSuccess?.();
      onCancel();
    } catch (err: any) {
      const message = err.response?.data?.message || 'Erro ao criar vaga';
      setError(Array.isArray(message) ? message.join(', ') : message);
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