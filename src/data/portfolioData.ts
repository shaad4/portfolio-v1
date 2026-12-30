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
    notes: [
      {
        heading: 'Where a person steps in',
        body: 'I built the Next.js editor and the FastAPI services that execute a workflow. In the example above, a webhook starts a run and an AI step drafts an email. The approval gate pauses the run. The draft only moves to the send step when a reviewer approves it.',
      },
      {
        heading: 'What if the workflow changes during review?',
        body: 'A reviewer might leave a draft open while someone edits the workflow. I tied each run to the version published when it started and stored its progress in PostgreSQL. That keeps the remaining steps consistent with what the reviewer saw.',
      },
      {
        heading: 'Handling a repeated event',
        body: 'If Kafka delivers the same event again, Relay finds the existing run by event ID. Retrying a failed step is a separate decision. I added checks for actions that may already have happened, such as sending an email, before allowing a replay.',
      },
    ],
  },
  {
    id: 'groven',
    title: 'Groven',
    highlight: 'Client portals and subscription billing',
    description: 'Groven gives service providers a dashboard for client work and each client a portal to send requests, share files and follow progress.',
    liveUrl: 'https://groven.in',
    githubUrl: 'https://github.com/shaad4/groven-platform',
    tags: ['React', 'Django', 'DRF', 'PostgreSQL', 'Redis', 'Celery', 'Stripe', 'AWS'],
    notes: [
      {
        heading: 'One request, two views',
        body: 'I built a React dashboard for providers and a separate portal for clients. A provider can track active requests across clients. Each client can follow their own requests and ask questions through real-time chat. Django Channels and Redis deliver messages and notifications to open sessions.',
      },
      {
        heading: 'Access belongs to a workspace',
        body: 'The same person can hold different roles in different workspaces. I linked each account to a workspace through a membership. When the client requests a record, the Django API checks the membership and role in that workspace before returning data.',
      },
      {
        heading: 'Subscriptions and deployment',
        body: 'I integrated Stripe for two subscription plans, used S3 for file uploads and deployed the application on AWS. HTTP requests, WebSockets and Celery jobs run as separate processes that share the Django codebase.',
      },
    ],
  },
  {
    id: 'hired',
    title: 'HireD',
    highlight: 'API and docs lead · 21 APIs',
    description: 'A five-person team at the Byte-Club buildathon built HireD to manage drivers and trips across an admin portal, a partner portal and a mobile app.',
    tags: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'React', 'Flutter', 'Supabase'],
    notes: [
      {
        heading: 'My role on the team',
        body: 'I led API development and documentation. I implemented 21 management APIs for admin accounts, companies, partner users and payout splits. I worked with teammates to connect those APIs to the web portals and driver app.',
      },
      {
        heading: 'Who can change a payout?',
        body: 'I scoped access by company and role and supported payout splits with effective dates. A split scheduled for a future date needs to coexist with the current one. I also worked on transaction and duplicate-request checks for trips, payroll and wallets.',
      },
      {
        heading: 'Working across three clients',
        body: 'I maintained API, migration and setup notes for the team and contributed to regression and integration tests. I also connected Supabase private storage and Geoapify location services.',
      },
    ],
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
