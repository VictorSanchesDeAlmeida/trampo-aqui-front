'use client';

import { useState } from 'react';
import { useCourses } from '@/hooks';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Search, GraduationCap, Building2, Calendar, ExternalLink, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';

export default function CoursesPage() {
  const [searchTitle, setSearchTitle] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  
  const { courses, loading, error, pagination } = useCourses({
    page: currentPage,
    limit: 12,
    title: searchTitle,
  });

  const handleSearch = () => {
    setSearchTitle(searchInput);
    setCurrentPage(1);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Cursos Disponíveis</h1>
        <p className="text-muted-foreground">
          Aprenda novas habilidades com nossos cursos profissionalizantes
        </p>
      </div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por título do curso..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyPress={handleKeyPress}
            className="pl-10"
          />
        </div>
        <Button onClick={handleSearch}>
          Buscar
        </Button>
      </div>

      {/* Error */}
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Loading */}
      {loading ? (
        <div className="flex items-center justify-center p-8">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      ) : (
        <>
          {/* Results */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {pagination?.total || 0} {(pagination?.total || 0) === 1 ? 'curso encontrado' : 'cursos encontrados'}
              </p>
              {searchTitle && (
                <Badge variant="secondary">
                  Busca: "{searchTitle}"
                </Badge>
              )}
            </div>

            {courses.length === 0 ? (
              <div className="text-center py-12">
                <GraduationCap className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Nenhum curso encontrado</h3>
                <p className="text-muted-foreground">
                  Tente ajustar os termos da sua busca
                </p>
              </div>
            ) : (
              <>
                {/* Courses Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {courses.map((course) => (
                    <Card key={course.id} className="h-full flex flex-col">
                      <CardHeader>
                        <CardTitle className="line-clamp-2">{course.title}</CardTitle>
                        {course.company && (
                          <CardDescription className="flex items-center gap-1">
                            <Building2 className="h-4 w-4" />
                            {course.company.name}
                          </CardDescription>
                        )}
                      </CardHeader>
                      <CardContent className="flex-1 flex flex-col">
                        <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-1">
                          {course.description}
                        </p>
                        
                        <div className="space-y-3">
                          {course.createdAt && (
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Calendar className="h-3 w-3" />
                              Publicado em {new Date(course.createdAt).toLocaleDateString('pt-BR')}
                            </div>
                          )}
                          
                          <Button 
                            asChild 
                            className="w-full"
                            size="sm"
                          >
                            <a 
                              href={course.link} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center gap-2"
                            >
                              <ExternalLink className="h-4 w-4" />
                              Acessar Curso
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Pagination */}
                {(pagination?.totalPages || 0) > 1 && (
                  <div className="flex items-center justify-between">
                    <Button
                      variant="outline"
                      onClick={() => setCurrentPage(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="h-4 w-4 mr-1" />
                      Anterior
                    </Button>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">
                        Página {currentPage} de {pagination?.totalPages || 1}
                      </span>
                    </div>
                    
                    <Button
                      variant="outline"
                      onClick={() => setCurrentPage(currentPage + 1)}
                      disabled={currentPage === (pagination?.totalPages || 1)}
                    >
                      Próximo
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}