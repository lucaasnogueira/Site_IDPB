# IDPB Manaus Moderna ⛪

Bem-vindo ao repositório do site oficial da **Igreja de Deus Pentecostal do Brasil (IDPB) - Manaus Moderna**. Este é um portal moderno e dinâmico desenvolvido para conectar a comunidade, compartilhar eventos, ministérios e mensagens espirituais.

## 🚀 Tecnologias

Este projeto foi construído com as tecnologias mais modernas do ecossistema web:

- **[Next.js 14](https://nextjs.org/)**: Framework React para produção com App Router.
- **[TypeScript](https://www.typescriptlang.org/)**: Tipagem estática para maior segurança e produtividade.
- **[Tailwind CSS](https://tailwindcss.com/)**: Estilização baseada em utilitários para um design responsivo e moderno.
- **[Sanity CMS](https://www.sanity.io/)**: Gerenciamento de conteúdo headless para blogs, eventos e páginas dinâmicas.
- **[Prisma](https://www.prisma.io/)**: ORM para interação robusta com o banco de dados PostgreSQL.
- **[Shadcn/UI](https://ui.shadcn.com/)**: Componentes de interface acessíveis e altamente customizáveis.
- **[Lucide React](https://lucide.dev/)**: Biblioteca de ícones elegantes e leves.

## ✨ Funcionalidades

- 📅 **Gestão de Eventos**: Calendário e detalhes de eventos da igreja.
- 📖 **Devocional Diário**: Espaço para leitura e reflexão espiritual.
- 👥 **Ministérios**: Informações sobre os diferentes grupos e trabalhos da igreja.
- ✍️ **Blog/Notícias**: Portal de notícias e artigos.
- 📞 **Contato**: Canal direto de comunicação com a igreja.
- 🔐 **Painel Administrativo**: Área restrita para gestão de conteúdo e usuários.

## 📂 Estrutura do Projeto

```text
idpb-manaus-moderna/
├── app/                  # Rotas da aplicação (App Router)
│   ├── (admin)/          # Rotas protegidas e painel administrativo
│   ├── (public)/         # Páginas públicas (Home, Sobre, Blog, etc)
│   ├── api/              # Endpoints da API Next.js
│   └── fonts/            # Fontes personalizadas
├── components/           # Componentes React reutilizáveis
├── lib/                  # Configurações de bibliotecas (Prisma, Sanity, etc)
├── prisma/               # Schema e migrações do banco de dados
├── sanity/               # Configurações e schemas do Sanity CMS
├── types/                # Definições de tipos TypeScript
└── public/               # Ativos estáticos (imagens, ícones)
```

## 🛠️ Como Iniciar

### Pré-requisitos

- Node.js (versão 18 ou superior)
- PostgreSQL (ou outro banco de dados compatível com Prisma)
- Conta no Sanity.io

### Instalação

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/idpb-manaus-moderna.git
   cd idpb-manaus-moderna
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure as variáveis de ambiente:
   Crie um arquivo `.env.local` na raiz do projeto e preencha as seguintes chaves:

   ```env
   # Sanity
   NEXT_PUBLIC_SANITY_PROJECT_ID=seu_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   SANITY_API_READ_TOKEN=seu_token

   # Database
   DATABASE_URL="postgresql://usuario:senha@localhost:5432/idpb_db?schema=public"

   # Auth
   NEXTAUTH_SECRET=um_segredo_aleatorio
   NEXTAUTH_URL="http://localhost:3000"
   ```

4. Prepare o banco de dados:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

## 📝 Licença

Este projeto está sob a licença [MIT](LICENSE).

---
Desenvolvido com ❤️ pela equipe IDPB Manaus Moderna.
