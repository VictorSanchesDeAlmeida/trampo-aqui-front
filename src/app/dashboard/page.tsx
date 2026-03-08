'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { UserRole } from '@/types';
import { Plus, Building2, Briefcase, GraduationCap, ExternalLink, Calendar } from 'lucide-react';

// Import components that will be created next
import { CreateJobForm } from '@/components/dashboard/CreateJobForm';
import { CreateCourseForm } from '@/components/dashboard/CreateCourseForm';
import { JobsList } from '@/components/dashboard/JobsList';
import { CoursesList } from '@/components/dashboard/CoursesList';

export default function DashboardPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('jobs');
  const [showCreateJob, setShowCreateJob] = useState(false);
  const [showCreateCourse, setShowCreateCourse] = useState(false);

  return (
    <ProtectedRoute allowedRoles={[UserRole.COMPANY]}>
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Gerencie suas vagas e cursos
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="jobs" className="flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              Vagas
            </TabsTrigger>
            <TabsTrigger value="courses" className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4" />
              Cursos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="jobs" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Suas Vagas</h2>
              <Button onClick={() => setShowCreateJob(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Nova Vaga
              </Button>
            </div>
            
            {showCreateJob ? (
              <Card>
                <CardHeader>
                  <CardTitle>Criar Nova Vaga</CardTitle>
                  <CardDescription>
                    Preencha os dados da nova vaga de emprego
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <CreateJobForm onCancel={() => setShowCreateJob(false)} />
                </CardContent>
              </Card>
            ) : (
              <JobsList />
            )}
          </TabsContent>

          <TabsContent value="courses" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Seus Cursos</h2>
              <Button onClick={() => setShowCreateCourse(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Novo Curso
              </Button>
            </div>
            
            {showCreateCourse ? (
              <Card>
                <CardHeader>
                  <CardTitle>Criar Novo Curso</CardTitle>
                  <CardDescription>
                    Preencha os dados do novo curso
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <CreateCourseForm onCancel={() => setShowCreateCourse(false)} />
                </CardContent>
              </Card>
            ) : (
              <CoursesList />
            )}
          </TabsContent>
        </Tabs>
      </div>
    </ProtectedRoute>
  );
}