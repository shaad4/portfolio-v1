import type { Project } from '@/types';

export interface Skill {
  name: string;
  icon: string;
  examples: Partial<Record<Project['id'], string>>;
}

export const groups: { title: string; tools: Skill[] }[] = [
  {
    title: 'Frontend',
    tools: [
      {
        name: 'React',
        icon: 'react',
        examples: {
          relay: 'Workflow controls and run history',
          groven: 'Provider dashboards and client portals',
          loop: 'Live screenshots and the action timeline',
          hired: 'API integration for the team’s web portals',
          metups: 'Event discovery and RSVP controls',
        },
      },
      {
        name: 'Next.js',
        icon: 'nextdotjs',
        examples: {
          relay: 'App Router pages for the workflow editor',
          loop: 'Test setup and session reports',
        },
      },
      {
        name: 'TypeScript',
        icon: 'typescript',
        examples: { loop: 'Typed browser sessions and report data' },
      },
      {
        name: 'JavaScript',
        icon: 'javascript',
        examples: {
          shoeverse: 'Shopping cart interactions',
          relay: 'Connecting workflow steps on the canvas',
          groven: 'Client requests and live chat updates',
          metups: 'Debounced autocomplete for event searches',
        },
      },
      {
        name: 'Tailwind CSS',
        icon: 'tailwindcss',
        examples: {
          shoeverse: 'Responsive storefront layouts',
          relay: 'Workflow editor panels and controls',
          groven: 'Client portal and dashboard layouts',
          metups: 'Event listings and RSVP forms',
        },
      },
      {
        name: 'React Flow',
        icon: 'workflow',
        examples: { relay: 'The drag-and-drop workflow editor' },
      },
      {
        name: 'Redux Toolkit',
        icon: 'redux',
        examples: { groven: 'Shared state across workspace views' },
      },
      {
        name: 'Framer Motion',
        icon: 'motion',
        examples: { groven: 'Transitions that respect reduced motion preferences' },
      },
      {
        name: 'Vite',
        icon: 'vitejs',
        examples: {
          groven: 'Local proxy for workspace subdomains and WebSockets',
          metups: 'Development server for the events app',
        },
      },
    ],
  },
  {
    title: 'AI & agents',
    tools: [
      {
        name: 'OpenAI API',
        icon: 'bot',
        examples: {
          loop: 'Choosing the next action from page content',
          relay: 'Generating text and choosing workflow branches',
        },
      },
      {
        name: 'Playwright',
        icon: 'playwright',
        examples: { loop: 'Isolated Chromium sessions with step-by-step screenshots' },
      },
      {
        name: 'MCP',
        icon: 'modelcontextprotocol',
        examples: { relay: 'Workflow tools for ChatGPT and Claude' },
      },
      {
        name: 'RAG',
        icon: 'retrieval',
        examples: { relay: 'Grounding AI responses in workspace documents' },
      },
      {
        name: 'pgvector',
        icon: 'vector',
        examples: { relay: 'Similarity search across embedded document passages' },
      },
      {
        name: 'Gemini',
        icon: 'sparkles',
        examples: {
          groven: 'Request summaries and suggested replies',
          relay: 'Selectable model for AI workflow steps',
        },
      },
    ],
  },
  {
    title: 'APIs & services',
    tools: [
      {
        name: 'Python',
        icon: 'python',
        examples: {
          shoeverse: 'Stock management and sales reports',
          relay: 'Asynchronous workflow execution and retries',
          groven: 'Workspace roles and subscription limits',
          loop: 'Browser agent and report generation',
          hired: 'Company access rules and payout calculations',
          metups: 'Event scheduling and attendance checks',
        },
      },
      {
        name: 'FastAPI',
        icon: 'fastapi',
        examples: {
          relay: 'Seven services for workflow automation',
          loop: 'Starting tests and fetching session results',
          hired: '21 management APIs for accounts and companies',
        },
      },
      {
        name: 'Django',
        icon: 'django',
        examples: {
          shoeverse: 'Storefront, shopping cart and orders',
          groven: 'Membership checks for each client workspace',
          metups: 'Separate services for events, accounts and RSVPs',
        },
      },
      {
        name: 'Django REST',
        icon: 'drf',
        examples: {
          groven: 'Client workspace and request APIs',
          metups: 'Account, event and RSVP APIs',
        },
      },
      {
        name: 'Stripe',
        icon: 'payment',
        examples: { groven: 'Recurring billing for two subscription plans' },
      },
      {
        name: 'Razorpay',
        icon: 'payment',
        examples: { shoeverse: 'Online payments at checkout' },
      },
      {
        name: 'SQLAlchemy',
        icon: 'sqlalchemy',
        examples: {
          relay: 'Asynchronous reads and writes for workflow runs',
          hired: 'Transactions for trips and payout rules',
          loop: 'Saving test sessions and findings',
        },
      },
      {
        name: 'WebSockets',
        icon: 'socket',
        examples: {
          groven: 'Live chat inside the client portal',
          metups: 'Live attendance and remaining capacity',
        },
      },
      {
        name: 'gRPC',
        icon: 'grpc',
        examples: {
          relay: 'Document retrieval calls between services',
          metups: 'Identity and capacity checks before each RSVP',
        },
      },
    ],
  },
  {
    title: 'Data & events',
    tools: [
      {
        name: 'PostgreSQL',
        icon: 'postgresql',
        examples: {
          shoeverse: 'Catalog, inventory and order records',
          relay: 'Published workflow versions and step results',
          groven: 'Workspace memberships and client requests',
          hired: 'Company payout splits with effective dates',
        },
      },
      {
        name: 'SQLite',
        icon: 'sqlite',
        examples: { loop: 'Local history of test runs and findings' },
      },
      {
        name: 'Redis',
        icon: 'redis',
        examples: {
          relay: 'Task queues for document processing',
          groven: 'Message delivery across chat sessions',
          metups: 'Event cache invalidation after edits',
        },
      },
      {
        name: 'Kafka',
        icon: 'apachekafka',
        examples: { relay: 'Workflow triggers with duplicate event handling' },
      },
      {
        name: 'Celery',
        icon: 'celery',
        examples: {
          relay: 'Scheduled triggers and background document ingestion',
          groven: 'Account verification emails',
          metups: 'RSVP confirmations and scheduled reminders',
        },
      },
      {
        name: 'RabbitMQ',
        icon: 'rabbitmq',
        examples: { metups: 'Routing RSVP events to the notification service' },
      },
      {
        name: 'Elasticsearch',
        icon: 'elasticsearch',
        examples: { metups: 'Autocomplete across event titles, descriptions and locations' },
      },
    ],
  },
  {
    title: 'Cloud & testing',
    tools: [
      {
        name: 'Docker',
        icon: 'docker',
        examples: {
          relay: 'Reproducible load tests with Docker Compose',
          groven: 'Shared application image for workers and APIs',
          hired: 'Containerized trip management services',
          metups: 'Local services behind a single gateway',
        },
      },
      {
        name: 'Kubernetes',
        icon: 'kubernetes',
        examples: { relay: 'Single-node K3s deployment with persistent storage' },
      },
      {
        name: 'GitHub Actions',
        icon: 'githubactions',
        examples: {
          relay: 'Service tests and multi-architecture image builds',
          groven: 'Release checks and independent frontend deployments',
        },
      },
      {
        name: 'AWS',
        icon: 'aws',
        examples: { groven: 'Initial deployment on EC2, S3 and RDS' },
      },
      {
        name: 'Oracle Cloud',
        icon: 'cloud',
        examples: { relay: 'Hosting the K3s cluster' },
      },
      {
        name: 'Supabase',
        icon: 'supabase',
        examples: {
          hired: 'Private file storage for the trip platform',
          groven: 'Signed URLs for private workspace files',
        },
      },
      {
        name: 'Nginx',
        icon: 'nginx',
        examples: {
          relay: 'Reverse proxy configuration for Docker deployments',
          groven: 'Routing API traffic through Cloudflare Tunnel',
          metups: 'Gateway for HTTP and WebSocket connections',
        },
      },
      {
        name: 'pytest',
        icon: 'pytest',
        examples: {
          relay: 'Service tests on pull requests',
          loop: 'Tests for the browser agent',
        },
      },
      {
        name: 'Jest',
        icon: 'jest',
        examples: { groven: 'Frontend tests before a release' },
      },
    ],
  },
];
