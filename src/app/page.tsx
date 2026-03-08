import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, GraduationCap, Users, Building2, Search, TrendingUp } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Encontre sua próxima
          <span className="text-primary"> oportunidade</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Conectamos talentos com empresas e oferecemos cursos para impulsionar sua carreira profissional.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/jobs">
            <Button size="lg" className="w-full sm:w-auto">
              <Search className="mr-2 h-4 w-4" />
              Buscar Vagas
            </Button>
          </Link>
          <Link href="/courses">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              <GraduationCap className="mr-2 h-4 w-4" />
              Ver Cursos
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-8">
        <Card>
          <CardHeader>
            <Briefcase className="h-10 w-10 text-primary mb-2" />
            <CardTitle>Vagas Diversas</CardTitle>
            <CardDescription>
              Encontre oportunidades em diversas áreas e níveis de experiência
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Vagas em tecnologia</li>
              <li>• Oportunidades remotas</li>
              <li>• Diferentes senioridades</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <GraduationCap className="h-10 w-10 text-primary mb-2" />
            <CardTitle>Cursos Profissionalizantes</CardTitle>
            <CardDescription>
              Aprenda novas habilidades com cursos oferecidos por empresas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Conteúdo de qualidade</li>
              <li>• Certificações válidas</li>
              <li>• Aprenda com experts</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Building2 className="h-10 w-10 text-primary mb-2" />
            <CardTitle>Para Empresas</CardTitle>
            <CardDescription>
              Cadastre sua empresa e publique vagas e cursos
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Gestão facilitada</li>
              <li>• Alcance qualificado</li>
              <li>• Interface intuitiva</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* Stats Section */}
      <section className="bg-muted/50 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-8">
          Números que impressionam
        </h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-primary mb-2">500+</div>
            <div className="text-muted-foreground">Vagas Disponíveis</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-2">200+</div>
            <div className="text-muted-foreground">Cursos Ativos</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-2">1000+</div>
            <div className="text-muted-foreground">Profissionais Cadastrados</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center space-y-6 py-12">
        <h2 className="text-3xl font-bold">
          Pronto para dar o próximo passo?
        </h2>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
          Cadastre-se agora e tenha acesso a todas as oportunidades disponíveis.
        </p>
        <Link href="/auth/register">
          <Button size="lg">
            <TrendingUp className="mr-2 h-4 w-4" />
            Começar Agora
          </Button>
        </Link>
      </section>
    </div>
  );
}