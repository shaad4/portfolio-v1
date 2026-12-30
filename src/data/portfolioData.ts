import type { Project } from '@/types';

export const portfolioData = {
  name: 'Mohammed Shaad N',
  title: 'Full-Stack & AI Engineer',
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
    category: 'AI workflows',
    highlight: 'A visual editor for AI workflows with human approvals.',
    description: 'I built a canvas where teams connect documents, AI models and tools. A workflow can draft an email, pause for review and send it only after a person approves it.',
    liveUrl: 'https://relay.shaadn.in',
    githubUrl: 'https://github.com/shaad4/relay-workflow-automation',
    tags: ['Next.js', 'FastAPI', 'PostgreSQL', 'Kafka', 'MCP'],
    notes: [
      { heading: 'Editing a running workflow', body: 'I tied every run to a published version and stored its progress in PostgreSQL. Changes to a draft leave an earlier run intact, even when it’s waiting for approval.' },
      { heading: 'Avoiding duplicate work', body: 'A repeated Kafka event retrieves the original run. Before retrying a failed step, Relay checks whether it could repeat an action like sending a message.' },
    ],
  },
  {
    id: 'groven',
    title: 'Groven',
    category: 'Client workspace',
    highlight: 'One workspace for client requests, chat and billing.',
    description: 'I built two views of the same work. Providers track requests across clients in a dashboard. Each client gets a private portal to share files, follow progress and ask questions.',
    liveUrl: 'https://groven.in',
    githubUrl: 'https://github.com/shaad4/groven-platform',
    tags: ['React', 'Django', 'PostgreSQL', 'Redis', 'Stripe'],
    notes: [
      { heading: 'Workspace permissions', body: 'An account can have different roles across workspaces. I made the API verify membership and role in the requested workspace before returning client data.' },
      { heading: 'Keeping clients in sync', body: 'I connected the React interfaces through Django Channels and Redis for live messages and notifications, and integrated Stripe for subscription billing.' },
    ],
  },
  {
    id: 'hired',
    title: 'HireD',
    category: 'Trip management',
    highlight: '21 management APIs for a five-person buildathon team.',
    description: 'I led API development and documentation for HireD at the Byte-Club buildathon. Our team connected an admin portal, a partner portal and a driver app.',
    tags: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Supabase'],
    notes: [
      { heading: 'My contribution', body: 'I implemented 21 management APIs for accounts, companies, partner users and payout splits. I also wrote migration notes and helped teammates integrate the web and mobile clients.' },
      { heading: 'Payout rules', body: 'I scoped permissions by company and role and added effective dates so a future payout split could coexist with the current one.' },
    ],
  },
  {
    id: 'metups',
    title: 'MetUps',
    category: 'Events',
    highlight: 'Event discovery, live RSVPs and notifications.',
    description: 'I built a meetup platform where people can search for events, RSVP and get live updates. The web app brings together separate services for accounts, events, attendance and notifications.',
    githubUrl: 'https://github.com/shaad4/metups-microservice',
    tags: ['React', 'Django', 'Elasticsearch', 'RabbitMQ', 'Redis'],
    notes: [
      { heading: 'Finding an event', body: 'I paired Elasticsearch prefix matching with debounced autocomplete. A short pause in typing triggers the search, and updates to an event invalidate cached results.' },
      { heading: 'What happens after an RSVP?', body: 'WebSockets deliver updates to open sessions. Email notifications travel through RabbitMQ to Celery workers, so the page can respond without waiting for email delivery.' },
    ],
  },
  {
    id: 'shoeverse',
    title: 'Shoeverse',
    category: 'E-commerce',
    highlight: 'A footwear storefront with a wallet and checkout.',
    description: 'I built a Django store that connects the customer experience with the tools needed to run a shoe shop.',
    githubUrl: 'https://github.com/shaad4/shoeverse-ecommerce',
    tags: ['Django', 'PostgreSQL', 'PWA'],
    notes: [
      { heading: 'Shopping flow', body: 'I worked on the path from saving a pair to a wishlist through applying a coupon, using a wallet and completing payment.' },
      { heading: 'Store operations', body: 'I also built an admin dashboard so the people running the store could manage the shop alongside the customer-facing storefront.' },
    ],
  },
];
