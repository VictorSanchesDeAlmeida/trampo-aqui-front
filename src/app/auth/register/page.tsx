'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Briefcase, Building } from 'lucide-react';

export default function RegisterPage() {
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-8">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">Criar Nova Conta</h1>
          <p className="text-muted-foreground mt-2">
            Escolha o tipo de conta que deseja criar
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Cadastro de Usuário */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Briefcase className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle>Buscar Vagas</CardTitle>
              <CardDescription>
                Crie uma conta para buscar vagas de emprego e fazer cursos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Buscar e se candidatar a vagas</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Acessar cursos gratuitos</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Salvar vagas favoritas</span>
                </div>
              </div>
              
              <Link href="/auth/register/usuario" className="block mt-6">
                <Button className="w-full">
                  Cadastro como Usuário
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Cadastro de Empresa */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <Building className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle>Publicar Vagas</CardTitle>
              <CardDescription>
                Crie uma conta empresarial para publicar vagas e ofertar cursos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Publicar vagas de emprego</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Ofertar cursos de capacitação</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Gerenciar candidatos</span>
                </div>
              </div>
              
              <Link href="/auth/register/empresa" className="block mt-6">
                <Button className="w-full" variant="outline">
                  Cadastro como Empresa
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center text-sm">
          Já tem uma conta?{' '}
          <Link href="/auth/login" className="text-primary hover:underline">
            Faça seu login
          </Link>
        </div>
      </div>
    </div>
  );
}