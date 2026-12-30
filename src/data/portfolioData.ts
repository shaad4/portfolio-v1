import type { Project } from '@/types';

export const portfolioData = {
  name: 'Mohammed Shaad N',
  title: 'Full-Stack & AI Engineer',
  subtitle: 'I build web apps and AI agents.',
  status: 'Open to work',
  email: 'mohammedshaadn@gmail.com',
  resumeUrl: '/Mohammed_Shaad_N_Resume.pdf',
  socials: {
    linkedin: 'https://www.linkedin.com/in/mohammed-shaad-n/',
    github: 'https://github.com/shaad4',
  },
};

export const projects: Project[] = [
  {
    id: 'relay',
    title: 'Relay',
    highlight: 'I built a visual editor for AI workflows with human approval.',
    description: 'From a single canvas, teams can connect documents, AI models and external tools, and pause a workflow for a human decision.',
    liveUrl: 'https://relay.shaadn.in',
    githubUrl: 'https://github.com/shaad4/relay-workflow-automation',
    tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'Kafka', 'gRPC', 'pgvector', 'MCP', 'K3s'],
  },
  {
    id: 'groven',
    title: 'Groven',
    highlight: 'Client portals and subscription billing',
    description: 'Groven gives service providers a dashboard for client work and each client a portal to send requests, share files and follow progress.',
    liveUrl: 'https://groven.in',
    githubUrl: 'https://github.com/shaad4/groven-platform',
    tags: ['React', 'Django', 'DRF', 'PostgreSQL', 'Redis', 'Celery', 'Stripe', 'AWS'],
  },
  {
    id: 'hired',
    title: 'HireD',
    highlight: 'API and docs lead · 21 APIs',
    description: 'A five-person team at the Byte-Club buildathon built HireD to manage drivers and trips across an admin portal, a partner portal and a mobile app.',
    tags: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'React', 'Flutter', 'Supabase'],
  },
];

export const moreWork = [
  {
    id: 'metups',
    title: 'MetUps',
    highlight: 'Live RSVPs and event search',
    githubUrl: 'https://github.com/shaad4/metups-microservice',
  },
  {
    id: 'shoeverse',
    title: 'Shoeverse',
    highlight: 'Storefront, checkout and wallets',
    githubUrl: 'https://github.com/shaad4/shoeverse-ecommerce',
  },
];
