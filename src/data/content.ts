// ---------------------------------------------------------------------------
// All content for both languages. Edit this file to update the portfolio.
// ---------------------------------------------------------------------------

export type Lang = 'en' | 'es';

export type Project = {
  num: string;
  title: string;
  year: string;
  desc: string;
  tags: string[];
  href: string;
};

// Language-independent identity
export const profile = {
  handle: 'est3banst',
  email: 'est3bandev@gmail.com', // ← change me
  available: true,
  socials: {
    github: 'https://github.com/est3banst',
    linkedin: 'https://www.linkedin.com/in/esteban-martínez-9b1031198',

  },
};

export type Content = {
  role: string;
  location: string;
  intro: {
    headline: { before: string; em: string; after: string };
    sub: string;
  };
  about: {
    body: string[];
    meta: { label: string; value: string }[];
  };
  approach: { title: string; desc: string }[];
  stack: { group: string; items: string[] }[];
  projects: Project[];
  ui: {
    available: string;
    booked: string;
    seeProjects: string;
    getInTouch: string;
    labels: { about: string; approach: string; stack: string; projects: string };
    footerCTA: { before: string; em: string; after: string; link: string };
    builtWith: string;
  };
};

export const content: Record<Lang, Content> = {
  en: {
    role: 'Web Developer',
    location: 'Montevideo, UY',
    intro: {
      headline: {
        before: 'Building modern web apps on ',
        em: 'cloud-native',
        after: ' foundations.',
      },
      sub: 'I design and ship full-stack systems that are fast, observable, and built to scale — from the React component all the way down to the infrastructure they run on.',
    },
    about: {
      body: [
        'I’m a web developer focused on getting products from idea to production. My background is in TypeScript on both ends of the stack, with a strong bias toward boring, reliable infrastructure.',
        'I care about how systems are wired together — how data flows, where the seams are, and what happens when something breaks. The work I’m proudest of is the kind nobody notices: it just runs.',
      ],
      meta: [
        { label: 'role', value: 'Web Developer' },
        { label: 'based in', value: 'Montevideo, UY' },
        { label: 'focus', value: 'Cloud architecture' },
        { label: 'open to', value: 'Freelance & contract' },
      ],
    },
    approach: [
      {
        title: 'Architect for change',
        desc: 'Loosely-coupled services, clear contracts, and boundaries that let teams move independently without stepping on each other.',
      },
      {
        title: 'Cloud-native by default',
        desc: 'Infrastructure as code, managed primitives over hand-rolled ops. I lean on AWS / GCP so the platform does the heavy lifting.',
      },
      {
        title: 'Observability first',
        desc: 'Logs, metrics, traces, and alerts wired in from day one. You can’t operate a system you can’t see into.',
      },
      {
        title: 'Ship small, ship often',
        desc: 'CI/CD that runs in minutes, preview environments per PR, and rollbacks that work. Velocity is a function of safety.',
      },
    ],
    stack: [
      { group: 'Frontend', items: ['React', 'TypeScript', 'Next.js', 'Vite', 'Tailwind / CSS'] },
      { group: 'Backend', items: ['Node.js', 'Hono / Express', 'Python', 'REST · GraphQL · tRPC'] },
      { group: 'Cloud & Infra', items: ['AWS', 'GCP', 'Terraform', 'Docker', 'CloudFront · CDN'] },
      { group: 'Data', items: ['PostgreSQL', 'Redis', 'DynamoDB', 'S3', 'Prisma · Drizzle'] },
      { group: 'DevOps', items: ['GitHub Actions', 'Vercel', 'Cloudflare', 'Sentry', 'OpenTelemetry'] },
    ],
    projects: [
      {
        num: '01',
        title: 'Salario Ya',
        year: '2025',
        desc: 'Payroll and accounting platform, multi-tenant on AWS and CloudFlare, with a React frontend and a Node.js backend running on Lambda and Workers using R2 for storage',
        tags: ['TypeScript' ,'React', 'AWS', 'CloudFlare', 'SQLite', 'R2', 'Pupeteer'],
        href: '#',
      },
      {
        num: '02',
        title: 'Booky',
        year: '2025',
        desc: 'Booking application with real-time availability, built with a React frontend and a Cloudflare Workers backend using cron jobs for state management.',
        tags: ['Cloudflare', 'TypeScript', 'AWS Cognito', 'Cron Jobs', 'Lambda', 'Durable Objects'],
        href: '#',
      },
      {
        num: '03',
        title: '7vence',
        year: '2024',
        desc: 'Internal billing service. Idempotent write paths, audit trail, and a clean admin UI for finance ops. Billing managment and centralization',
        tags: ['Node.js', 'TypeScript','PostgreSQL', 'GCP', 'React' , 'AWS S3'],
        href: '#',
      },
     
    ],
    ui: {
      available: 'available for work',
      booked: 'currently booked',
      seeProjects: 'See projects',
      getInTouch: 'Get in touch',
      labels: {
        about: 'About',
        approach: 'How I work',
        stack: 'Stack',
        projects: 'Selected work',
      },
      footerCTA: {
        before: 'Have something to ',
        em: 'build',
        after: '? ',
        link: 'Let’s talk.',
      },
      builtWith: 'built with vite · react · ts',
    },
  },

  es: {
    role: 'Desarrollador Web',
    location: 'Montevideo, UY',
    intro: {
      headline: {
        before: 'Apps web modernas sobre bases ',
        em: 'cloud-native',
        after: '.',
      },
      sub: 'Diseño y entrego sistemas full-stack rápidos, observables y pensados para escalar — desde el componente de React hasta la infraestructura sobre la que corren.',
    },
    about: {
      body: [
        'Soy desarrollador web enfocado en llevar productos desde la idea hasta producción. Mi base es TypeScript en ambos extremos del stack, con una preferencia fuerte por la infraestructura aburrida y confiable.',
        'Me importa cómo se conectan los sistemas — cómo fluyen los datos, dónde están las costuras y qué pasa cuando algo se rompe. El trabajo del que estoy más orgulloso es el que nadie nota: simplemente funciona.',
      ],
      meta: [
        { label: 'rol', value: 'Desarrollador Web' },
        { label: 'desde', value: 'Montevideo, UY' },
        { label: 'foco', value: 'Arquitectura cloud' },
        { label: 'disponible para', value: 'Freelance y contrato' },
      ],
    },
    approach: [
      {
        title: 'Arquitectura para el cambio',
        desc: 'Servicios débilmente acoplados, contratos claros y límites que permiten a los equipos moverse de forma independiente sin pisarse.',
      },
      {
        title: 'Cloud-native por defecto',
        desc: 'Infraestructura como código y primitivas administradas en lugar de operaciones a mano. Me apoyo en AWS / GCP para que la plataforma haga el trabajo pesado.',
      },
      {
        title: 'Observabilidad primero',
        desc: 'Logs, métricas, traces y alertas conectados desde el día uno. No se puede operar un sistema que no se puede ver.',
      },
      {
        title: 'Iteraciones cortas y frecuentes',
        desc: 'CI/CD que corre en minutos, entornos de preview por PR y rollbacks que funcionan. La velocidad es función de la seguridad.',
      },
    ],
    stack: [
      { group: 'Frontend', items: ['React', 'TypeScript', 'Next.js', 'Vite', 'Tailwind / CSS'] },
      { group: 'Backend', items: ['Node.js', 'Hono / Express', 'Python', 'REST · GraphQL · tRPC'] },
      { group: 'Cloud & Infra', items: ['AWS', 'GCP', 'Terraform', 'Docker', 'CloudFront · CDN'] },
      { group: 'Datos', items: ['PostgreSQL', 'Redis', 'DynamoDB', 'S3', 'Prisma · Drizzle'] },
      { group: 'DevOps', items: ['GitHub Actions', 'Vercel', 'Cloudflare', 'Sentry', 'OpenTelemetry'] },
    ],
    projects: [
      {
        num: '01',
        title: 'Salario Ya',
        year: '2025',
        desc: 'Plataforma de nómina y contabilidad, multi-tenant sobre AWS y CloudFlare con un frontend en React y un backend en Node.js corriendo sobre Lambda y Workers usando R2 para almacenamiento',
        tags: ['TypeScript' ,'React', 'AWS', 'CloudFlare', 'SQLite', 'R2', 'Pupeteer'],
        href: '#',
      },
       {
        num: '02',
        title: 'Booky',
        year: '2025',
        desc: 'Aplicación de citas y gestión de turnos, con actualizaciones en tiempo real. Hecha con React, TypeScript, CloudFlare Workers y notificaciones con Cron jobs.',
        tags: ['Cloudflare', 'TypeScript', 'AWS Cognito', 'Cron Jobs', 'Lambda', 'Durable Objects'],
        href: '#',
      },
      {
        num: '03',
        title: '7vence',
        year: '2024',
        desc: 'Servicio interno de facturación. Escrituras idempotentes, registro de auditoría y un panel de administración prolijo para el equipo de finanzas. Centralización de facturas y documentos',
        tags: ['Node.js', 'TypeScript', 'MySQL', 'GCP', 'React', 'AWS S3'],
        href: '#',
      },
     
    ],
    ui: {
      available: 'disponible para trabajar',
      booked: 'agenda completa',
      seeProjects: 'Ver proyectos',
      getInTouch: 'Escribime',
      labels: {
        about: 'Sobre mí',
        approach: 'Cómo trabajo',
        stack: 'Stack',
        projects: 'Trabajos',
      },
      footerCTA: {
        before: '¿Tenés algo para ',
        em: 'construir',
        after: '? ',
        link: 'Hablemos.',
      },
      builtWith: 'hecho con vite · react · ts',
    },
  },
};