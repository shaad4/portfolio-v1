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
    description: 'I led API development for a five-person team at the Byte-Club buildathon. I built and documented 21 management APIs for a trip platform with a driver app and two web portals.',
    tags: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Supabase'],
    notes: [
      { heading: 'My contribution', body: 'I designed the account, company and payout APIs, wrote migration notes and helped teammates connect the web and mobile clients.' },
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
    description: 'I built a footwear store where shoppers can compare sizes, save a pair and place an order. Store staff can track stock and handle returns from a separate dashboard.',
    githubUrl: 'https://github.com/shaad4/shoeverse-ecommerce',
    tags: ['Django', 'PostgreSQL', 'Tailwind CSS', 'Razorpay'],
    notes: [
      { heading: 'Shopping flow', body: 'I added coupons and three payment options at checkout. Customers can pay through Razorpay, use their wallet balance or pay on delivery.' },
      { heading: 'Store operations', body: 'I built controls for product variants and stock levels, along with sales reports that staff can export to PDF or Excel.' },
    ],
  },
];
