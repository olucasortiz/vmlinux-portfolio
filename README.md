# Portfolio Full Stack

Portfolio web full stack com visual de desktop Linux rodando no navegador, foco em Node.js, TypeScript, React, PostgreSQL e IA aplicada.

## Estrutura

```text
portfolio/
├── frontend/
├── backend/
└── README.md
```

## Stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS, App Router
- Backend: Node.js, TypeScript, Fastify
- Banco: estrutura pronta para PostgreSQL, com dados mockados organizados para evoluir
- IA: endpoints simples para resumo, classificacao e sugestao de resposta

## Como rodar

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

API disponivel em `http://localhost:3333`.

Opcional:

```bash
copy .env.example .env
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Aplicacao disponivel em `http://localhost:3000`.

Opcional:

```bash
copy .env.example .env.local
```

Variavel suportada:

```bash
NEXT_PUBLIC_API_URL=http://localhost:3333
```

## O que o projeto entrega

- Desktop fake inspirado em Linux com wallpaper, top bar e dock
- Icones clicaveis para About, Projects, Skills, AI, Contact, Resume e Terminal
- Janelas responsivas com visual consistente
- Terminal simulado com comandos como `help`, `whoami`, `projects`, `skills` e `open projects`
- Integracao real frontend-backend para perfil, projetos, skills, contato e IA
- Fallback local no frontend para demonstracao mesmo sem backend ativo
- Pagina separada de curriculo em `/resume`

## Endpoints principais

- `GET /api/profile`
- `GET /api/projects`
- `GET /api/projects/:id`
- `GET /api/skills`
- `GET /api/contact`
- `GET /api/ai`
- `POST /api/ai/summarize`
- `POST /api/ai/classify`
- `POST /api/ai/reply`

## Onde editar o conteudo

- Perfil, projetos, skills e contato: [backend/src/data/portfolio-data.ts](C:/vmlinux-portfolio/backend/src/data/portfolio-data.ts)
- UI principal do desktop: [frontend/components/portfolio-desktop.tsx](C:/vmlinux-portfolio/frontend/components/portfolio-desktop.tsx)
- Integracao com API: [frontend/services/portfolio-api.ts](C:/vmlinux-portfolio/frontend/services/portfolio-api.ts)

## Observacao sobre PostgreSQL

Para manter o projeto simples e funcional, os dados estao mockados no backend. A estrutura foi organizada para evoluir depois para PostgreSQL com Prisma sem refatoracao pesada.
