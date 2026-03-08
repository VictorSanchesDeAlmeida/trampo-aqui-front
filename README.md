# Trampo Aqui - Frontend 🚀

Frontend da plataforma **Trampo Aqui** construído com **Next.js 16**, **TypeScript** e **Tailwind CSS**. Interface moderna e responsiva para consumir a API de vagas e cursos.

## 🛠️ Tecnologias Utilizadas

- **[Next.js 16](https://nextjs.org/)** - Framework React para produção
- **[TypeScript](https://typescriptlang.org/)** - Linguagem tipada
- **[Tailwind CSS](https://tailwindcss.com/)** - Framework CSS utilitário
- **[shadcn/ui](https://ui.shadcn.com/)** - Componentes de interface
- **[React Hook Form](https://react-hook-form.com/)** - Gerenciamento de formulários
- **[Zod](https://zod.dev/)** - Validação de schemas
- **[Axios](https://axios-http.com/)** - Cliente HTTP
- **[Lucide React](https://lucide.dev/)** - Ícones
- **[jwt-decode](https://www.npmjs.com/package/jwt-decode)** - Decodificação de JWT

## 🚀 Como Executar

### Pré-requisitos

- **Node.js** 18+ 
- **pnpm** (recomendado) ou **npm**
- **API Backend** rodando (veja o README da API)

### 1. Instalar Dependências

```bash
# Instalar dependências
pnpm install
```

### 2. Configurar Ambiente

O arquivo `.env.local` já está configurado com:

```bash
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### 3. Executar em Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
pnpm dev

# Se a porta 3000 estiver em uso (pela API), use:
pnpm dev --port 3002
```

A aplicação estará disponível em `http://localhost:3002`

## 📱 Funcionalidades

### 🔐 Autenticação
- **Login** com email e senha
- **Registro** como usuário ou empresa
- **Logout** seguro
- **Proteção de rotas** baseada em roles

### 👥 Para Usuários
- **Visualizar vagas** disponíveis
- **Buscar vagas** por título
- **Ver cursos** oferecidos
- **Buscar cursos** por título
- **Navegação** responsiva

### 🏢 Para Empresas
- **Dashboard** para gerenciamento
- **Criar vagas** de emprego
- **Gerenciar vagas** existentes
- **Publicar cursos** profissionalizantes
- **Gerenciar cursos** publicados

### 📱 Interface
- **Totalmente responsiva**
- **Modo escuro/claro** automático
- **Componentes modernos** do shadcn/ui
- **Navegação intuitiva**
- **Validação em tempo real**

## 🗂️ Estrutura do Projeto

```
src/
├── app/                    # App Router do Next.js
│   ├── auth/              # Páginas de autenticação
│   │   ├── login/         # Login
│   │   └── register/      # Registro
│   ├── jobs/              # Listagem de vagas
│   ├── courses/           # Listagem de cursos
│   ├── dashboard/         # Dashboard de empresa
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx          # Homepage
│   └── gobal.css         # Estilos globais
├── components/            # Componentes React
│   ├── ui/               # Componentes do shadcn/ui
│   ├── dashboard/        # Componentes do dashboard
│   ├── Header.tsx        # Header principal
│   └── ProtectedRoute.tsx # HOC para proteção
├── context/              # Context do React
│   └── AuthContext.tsx   # Contexto de autenticação
├── hooks/                # Hooks personalizados
│   ├── useJobs.ts        # Hook para vagas
│   └── useCourses.ts     # Hook para cursos
├── lib/                  # Bibliotecas e utilitários
│   ├── http-client.ts    # Cliente HTTP com interceptors
│   └── utils.ts         # Utilitários gerais
├── services/             # Serviços da API
│   ├── auth.service.ts   # Serviços de autenticação
│   ├── job.service.ts    # Serviços de vagas
│   ├── course.service.ts # Serviços de cursos
│   └── company.service.ts # Serviços de empresas
└── types/               # Definições TypeScript
    ├── auth.ts          # Tipos de autenticação
    ├── api.ts           # Tipos da API
    └── index.ts         # Exportações
```

## 🚀 Deploy

### Build para Produção
```bash
pnpm build
pnpm start
```

### Variáveis de Ambiente
```bash
# .env.local (desenvolvimento)
NEXT_PUBLIC_API_URL=http://localhost:3000

# .env.production (produção)
NEXT_PUBLIC_API_URL=https://api.trampoaqui.com
```

**Desenvolvido com ❤️ usando Next.js e shadcn/ui**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
