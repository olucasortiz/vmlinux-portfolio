import type { PortfolioData } from "@/types/portfolio";

export const fallbackPortfolioData: PortfolioData = {
  profile: {
    name: "Lucas Ortiz",
    role: "Desenvolvedor Full Stack Junior",
    headline: "Node.js, TypeScript, React e APIs com foco em produto",
    summary:
      "Desenvolvedor full stack em formacao com foco em Node.js, TypeScript e React. Gosto de construir interfaces claras, APIs organizadas e integracoes entre frontend, backend e banco de dados com boa legibilidade e senso de produto.",
    location: "Brasil",
    email: "lucassas@outlook.com",
    availability: "Disponivel para oportunidades Full Stack Junior",
    focusAreas: [
      "Node.js e TypeScript no backend",
      "React e Next.js no frontend",
      "APIs REST organizadas e integracao ponta a ponta",
      "PostgreSQL e modelagem relacional",
      "Experiencia web clara, responsiva e funcional",
    ],
    githubUrl: "https://github.com/olucasortiz",
    linkedinUrl: "https://www.linkedin.com/in/lucasortizcampos",
    resumeUrl: "/resume",
    links: [
      { label: "GitHub", href: "https://github.com/olucasortiz" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/lucasortizcampos" },
      { label: "Email", href: "mailto:lucassas@outlook.com" },
    ],
  },

  projects: [
    {
      id: "geodoc",
      name: "GeoDoc",
      description:
        "Plataforma full stack para gestão geoespacial de documentos com processamento inteligente e visualização em mapa.",
      stack: [
        "Node.js",
        "TypeScript",
        "Fastify",
        "Python",
        "FastAPI",
        "React",
        "Leaflet",
        "PostgreSQL",
        "Supabase",
        "Docker",
      ],
      status: "Em destaque",
      repositoryUrl: "https://github.com/olucasortiz/geodoc-backend",
      demoUrl: "https://geodoc-frontend.onrender.com",
      highlights: [
        "Arquitetura de microserviços com integração entre Node.js e Python",
        "Processamento de documentos com resumo, categorização e palavras-chave",
        "Visualização geoespacial interativa utilizando Leaflet",
        "Persistência de dados em PostgreSQL via Supabase",
        "Deploy em ambiente cloud com Docker e Render",
      ],
      cover:
        "linear-gradient(135deg, rgba(59,130,246,0.85), rgba(16,185,129,0.65), rgba(14,165,233,0.5))",
    },
    {
      id: "resource-booking-api",
      name: "Resource Booking API",
      description:
        "API REST para agendamento de recursos com controle de concorrência e consistência de dados.",
      stack: [
        "Node.js",
        "TypeScript",
        "PostgreSQL",
        "Prisma",
        "Docker",
        "REST API",
      ],
      status: "API pronta",
      repositoryUrl: "https://github.com/olucasortiz/resource-booking-api",
      demoUrl: "https://resource-booking-web.vercel.app/",
      highlights: [
        "Validação de conflitos em reservas de recursos",
        "Controle de concorrência utilizando transações",
        "Persistência relacional com PostgreSQL e Prisma ORM",
        "Estrutura pronta para integração com frontend",
        "Ambiente containerizado para testes e execução",
      ],
      cover:
        "linear-gradient(135deg, rgba(15,23,42,0.9), rgba(71,85,105,0.7), rgba(148,163,184,0.5))",
    },
  ],

  skills: [
    {
      category: "Backend",
      items: ["Node.js", "TypeScript", "Fastify", "Express", "REST API"],
    },
    {
      category: "Frontend",
      items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
    },
    {
      category: "Banco de Dados",
      items: ["PostgreSQL", "SQL", "Prisma", "Modelagem relacional"],
    },
    {
      category: "DevOps / Ferramentas",
      items: ["Git", "GitHub", "Docker", "Linux", "Vercel", "Render"],
    },
  ],

  contact: [
    {
      label: "Email",
      value: "lucassas@outlook.com",
      href: "mailto:lucassas@outlook.com",
      description: "Canal principal para contato profissional.",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/lucasortizcampos",
      href: "https://www.linkedin.com/in/lucasortizcampos",
      description: "Perfil profissional com networking e experiencia.",
    },
    {
      label: "GitHub",
      value: "github.com/olucasortiz",
      href: "https://github.com/olucasortiz",
      description: "Repositorios, estudos e projetos publicados.",
    },
  ],

  certificates: [
    {
      id: "javascript",
      name: "Formacao Javascript",
      issuer: "Udemy",
      category: "Backend",
      issueDate: "2025",
      credentialUrl:
        "https://drive.google.com/file/d/1L84rAkFhqlxhBdhfPOHAHtgNeAn4gI09/view?usp=sharing",
    },
    {
      id: "react-next",
      name: "React e Next.js para interfaces modernas",
      issuer: "Udemy",
      category: "Frontend",
      issueDate: "2026",
      credentialUrl:
        "https://drive.google.com/file/d/1j56fvksTHn3hwwzSiq7nb8LKV5TIa89M/view?usp=sharing",
    },
    {
      id: "ai-fluency",
      name: "AI Fluency: Framework & Foundations",
      issuer: "Anthropic",
      category: "IA",
      issueDate: "2026",
      credentialUrl:
        "https://drive.google.com/file/d/1vc-EkZQW3oAaHQPXiIEFX_6yIyB9wuCg/view?usp=sharing",
    },
    {
      id: "ai-101",
      name: "Claude 101",
      issuer: "Anthropic",
      category: "IA",
      issueDate: "2026",
      credentialUrl:
        "https://drive.google.com/file/d/13un2MFBhIvrVLHGt6UFPM8K9qemIH1Hx/view?usp=sharing",
    },
  ],

  journey: [
    {
      title: "Formacao academica",
      items: [
        {
          id: "college",
          title: "Sistemas de Informação",
          organization: "UNOESTE - Universidade do Oeste Paulista",
          period: "2022 - atual",
          description:
            "Formação em Sistemas de Informação com foco em desenvolvimento web, lógica de programação, banco de dados e fundamentos de engenharia de software.",
        },
      ],
    },
    {
      title: "Experiencia e pratica",
      items: [
        {
          id: "estagio",
          title: "Estagio",
          organization: "INSS",
          period: "05/2023 - 05/2025",
          description:
            "Atuação no atendimento ao público e suporte em atividades relacionadas à área de TI, auxiliando na organização de processos, uso de sistemas internos e resolução de demandas operacionais.",
        },
        {
          id: "professor",
          title: "Professor de Programação e Robótica",
          organization: "Colégio Maximus",
          period: "05/2025 - atual",
          description:
            "Ensino de lógica de programação e pensamento computacional para alunos de 6 a 14 anos, com introdução ao desenvolvimento em JavaScript. Desenvolvimento de habilidades de resolução de problemas e adaptação de conteúdo técnico para linguagem acessível.",
        },
        {
          id: "estagio-supervisionado",
          title: "Desenvolvimento de Sistema (Estágio Supervisionado)",
          organization: "Lion Fitness Academia",
          period: "02/2026 - atual",
          description:
            "Desenvolvimento de sistema para gestão de academia, com foco em backend e construção de APIs REST.\nLevantamento de requisitos e documentação (ERS).\nImplementação de CRUD, regras de negócio e integração com banco de dados.\nEstruturação da aplicação seguindo boas práticas de desenvolvimento.\nTecnologias utilizadas: Java, PostgreSQL, React, Next.js, TypeScript e Docker.",
        },
      ],
    },
  ],
};
