import { PortfolioData } from '@/types';

export const portfolioData: PortfolioData = {
  name: 'Mohammed Shaad N',
  handle: '@buildwithshaad',

  // HERO
  title: "Hi, I'm Shaad",
  tagline: 'I turn problems into products.',
  subtitle:
    'Python backend & full-stack developer building SaaS products, distributed systems, and AI workflows that run in the real world.',

  status: "psst... i'm open to work",

  meetingLink: 'https://cal.com',
  email: 'mohammedshaadn@gmail.com',
  resumeUrl: '/Mohammed_Shaad_N_Resume.pdf',

  githubFollowers: 0,

  socials: {
    twitter: 'https://x.com/buildwithshaad',
    linkedin: 'https://www.linkedin.com/in/mohammed-shaad-n/',
    github: 'https://github.com/shaad4',
    instagram: 'https://www.instagram.com/sha.aadn/',
  },

  // PROJECTS
  projects: [
    {
      id: 'relay',
      kind: 'relay',
      title: 'Relay',
      description:
        'AI workflow automation with a durable execution engine, document retrieval, and human approvals. Seven FastAPI services connect through Kafka and gRPC.',
      image: '/relay-icon.png',
      liveUrl: 'https://relay.shaad.site',
      githubUrl: 'https://github.com/shaad4/relay-workflow-automation',
      status: 'completed',
      highlight: 'RAG + MCP · Deployed on Oracle Cloud with K3s',
      tags: ['FastAPI', 'Next.js', 'PostgreSQL', 'Kafka', 'gRPC', 'pgvector', 'MCP', 'K3s'],
    },
    {
      id: 'groven',
      kind: 'groven',
      title: 'Groven',
      description:
        'A multi-tenant client management platform with provider dashboards, client portals, real-time messaging, and subscription billing.',
      image: '/projects/groven.png',
      liveUrl: 'https://groven.in',
      githubUrl: 'https://github.com/shaad4/groven-platform',
      status: 'live',
      highlight: 'Tenant-scoped access · Stripe billing · AWS deployment',
      tags: ['Django', 'DRF', 'React', 'PostgreSQL', 'Redis', 'Celery', 'Stripe', 'AWS'],
    },
    {
      id: 'hired',
      kind: 'hired',
      title: 'HireD',
      description:
        'Driver and trip management across admin, partner, and mobile apps. Led backend and documentation in a five-person buildathon team, delivering 21 management APIs.',
      image: '',
      status: 'completed',
      highlight: 'Backend & documentation lead · Byte-Club buildathon',
      tags: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'React', 'Supabase', 'Docker'],
    },
    {
      id: 'metups',
      kind: 'metups',
      title: 'MetUps',
      description:
        'A real-time meetup platform with independent auth, event, RSVP, and notification services. Event messaging, live updates, and full-text search keep everything connected.',
      image: '/projects/metups.png',
      githubUrl: 'https://github.com/shaad4/metups-microservice',
      status: 'completed',
      highlight: 'Independent services · Real-time updates · Full-text search',
      tags: ['Django', 'React', 'gRPC', 'RabbitMQ', 'Redis', 'Elasticsearch', 'Docker'],
    },
    {
      id: 'shoeverse',
      kind: 'shoeverse',
      title: 'Shoeverse',
      description:
        'A Django e-commerce platform with payments, a wallet, coupons, wishlists, and an admin dashboard for managing the store.',
      image: '/projects/shoeverse.png',
      githubUrl: 'https://github.com/shaad4/shoeverse-ecommerce',
      status: 'completed',
      highlight: 'Storefront, checkout, and operations in one platform',
      tags: ['Django', 'PostgreSQL', 'Payments', 'E-Commerce', 'PWA'],
    },
  ],

  // EXPERIENCE
  experiences: [
    {
      id: 'brocamp',
      company: 'Brocamp',
      role: 'Self-Directed Software Trainee',
      type: 'Training',
      period: 'AUG 2025 - Present',
      location: 'India',
      logoUrl: '/brototype.jpg',
      logoBg: 'bg-blue-600',
      logoText: 'BC',
      description: [
        'Project-based training in Python full-stack development, API design, distributed systems, and deployment.',
        'Built and deployed SaaS products and AI workflow automation using Django, FastAPI, React, and PostgreSQL.',
        'Worked with event messaging, background jobs, and containerized services across AWS and Oracle Cloud.',
        'Practiced code review, sprint planning, testing, and iterative delivery.',
      ],
      skills: [
        'Python',
        'FastAPI',
        'Django',
        'DRF',
        'React',
        'Next.js',
        'PostgreSQL',
        'Docker',
        'K3s',
        'AWS',
        'Microservices',
      ],
    },
  ],

  // EDUCATION
  education: [
    {
      id: 'bca',
      institution: 'University of Calicut',
      degree: 'Bachelor of Computer Applications (BCA)',
      period: '2022 - 2025',
      location: 'Kerala, India',
      logo: '/calicut-university.png',
      description:
        'Built a strong foundation in Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, Software Engineering, and Web Technologies.',
    },
  ],

  // Core skills — supporting tools are listed with their projects.
  skills: [
    {
      "name": "Python",
      "icon": "python",
      "iconUrl": "/skills/python.svg",
      "category": "languages",
      "color": "#3776AB"
    },
    {
      "name": "JavaScript",
      "icon": "javascript",
      "iconUrl": "/skills/javascript.svg",
      "category": "languages",
      "color": "#F7DF1E"
    },
    {
      "name": "Django",
      "icon": "django",
      "iconUrl": "/skills/django.svg",
      "category": "backend",
      "color": "#44B78B"
    },
    {
      "name": "FastAPI",
      "icon": "fastapi",
      "iconUrl": "/skills/fastapi.svg",
      "category": "backend",
      "color": "#009688"
    },
    {
      "name": "React",
      "icon": "react",
      "iconUrl": "/skills/react.svg",
      "category": "frontend",
      "color": "#61DAFB"
    },
    {
      "name": "Next.js",
      "icon": "nextdotjs",
      "iconUrl": "/skills/nextdotjs.svg",
      "category": "frontend",
      "color": "#000000"
    },
    {
      "name": "Tailwind CSS",
      "icon": "tailwindcss",
      "iconUrl": "/skills/tailwindcss.svg",
      "category": "frontend",
      "color": "#06B6D4"
    },
    {
      "name": "PostgreSQL",
      "icon": "postgresql",
      "iconUrl": "/skills/postgresql.svg",
      "category": "data",
      "color": "#4169E1"
    },
    {
      "name": "MongoDB",
      "icon": "mongodb",
      "iconUrl": "/skills/mongodb.svg",
      "category": "data",
      "color": "#47A248"
    },
    {
      "name": "Redis",
      "icon": "redis",
      "iconUrl": "/skills/redis.svg",
      "category": "data",
      "color": "#FF4438"
    },
    {
      "name": "Kafka",
      "icon": "apachekafka",
      "iconUrl": "/skills/apachekafka.svg",
      "category": "architecture",
      "color": "#000000"
    },
    {
      "name": "RabbitMQ",
      "icon": "rabbitmq",
      "iconUrl": "/skills/rabbitmq.svg",
      "category": "architecture",
      "color": "#FF6600"
    },
    {
      "name": "Celery",
      "icon": "celery",
      "iconUrl": "/skills/celery.svg",
      "category": "architecture",
      "color": "#37814A"
    },
    {
      "name": "gRPC",
      "icon": "grpc",
      "iconUrl": "/skills/grpc.svg",
      "category": "backend",
      "color": "#4285F4"
    },
    {
      "name": "Docker",
      "icon": "docker",
      "iconUrl": "/skills/docker.svg",
      "category": "tools",
      "color": "#2496ED"
    },
    {
      "name": "Kubernetes (K3s)",
      "icon": "kubernetes",
      "iconUrl": "/skills/kubernetes.svg",
      "category": "tools",
      "color": "#326CE5"
    },
    {
      "name": "AWS",
      "icon": "aws",
      "iconUrl": "/skills/aws.svg",
      "category": "tools",
      "color": "#FF9900"
    },
    {
      "name": "Git",
      "icon": "git",
      "iconUrl": "/skills/git.svg",
      "category": "tools",
      "color": "#F05032"
    },
    {
      "name": "GitHub Actions",
      "icon": "githubactions",
      "iconUrl": "/skills/githubactions.svg",
      "category": "tools",
      "color": "#2088FF"
    },
    {
      "name": "Pytest",
      "icon": "pytest",
      "iconUrl": "/skills/pytest.svg",
      "category": "tools",
      "color": "#0A9EDC"
    },
    {
      "name": "MCP",
      "icon": "modelcontextprotocol",
      "iconUrl": "/skills/modelcontextprotocol.svg",
      "category": "ai",
      "color": "#000000"
    },
    {
      "name": "RAG",
      "icon": "brain-circuit",
      "category": "ai",
      "color": "#8B5CF6"
    }
  ],

  // ABOUT
  bio: {
    intro:
      "I'm Shaad, a Python backend and full-stack developer based in Kerala, India.",
    details:
      'I build software from the API and database up to the interface. My work spans multi-tenant SaaS, distributed services, and AI automation, with a focus on reliable execution, testing, and thoughtful access control.',
    recentProject: {
      name: 'Relay',
      description:
        ', a completed AI workflow platform with durable execution, RAG, and an MCP server for ChatGPT and Claude. Built with FastAPI and Next.js, and deployed on Oracle Cloud with K3s.',
      url: 'https://relay.shaad.site',
      status: 'completed',
    },
    closing:
      'BCA graduate. Third place at the Codex Community Hackathon, Calicut. Always learning, and open to meaningful work.',
  },

  // FOOTER
  colophon: {
    craftedBy: 'Mohammed Shaad N',

    inspiredBy: [
      {
        name: 'Mohith',
        url: 'https://www.mohith.xyz/',
      },
      {
        name: 'Vercel',
        url: 'https://vercel.com',
      },
      {
        name: 'Next.js',
        url: 'https://nextjs.org',
      },
      {
        name: 'shadcn/ui',
        url: 'https://ui.shadcn.com',
      },
      {
        name: 'Tailwind CSS',
        url: 'https://tailwindcss.com',
      },
    ],

    builtWith: [
      {
        name: 'Next.js',
        url: 'https://nextjs.org',
      },
      {
        name: 'TypeScript',
        url: 'https://www.typescriptlang.org',
      },
      {
        name: 'Tailwind CSS',
        url: 'https://tailwindcss.com',
      },
      {
        name: 'Vercel',
        url: 'https://vercel.com',
      },
    ],
  },
};
