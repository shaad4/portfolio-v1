export interface Project {
  id: string;
  kind: 'relay' | 'groven' | 'metups' | 'shoeverse' | 'hired';
  title: string;
  description: string;
  image: string;
  highlight?: string;
  liveUrl?: string;
  githubUrl?: string;
  stars?: number;
  status: 'live' | 'completed' | 'in-progress' | 'archived';
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  type: 'Intern' | 'Freelance' | 'Full-time' | 'Contract' | 'Training';
  period: string;
  location?: string;
  logoBg: string;
  logoText: string;
  logoUrl?: string;
  description: string[];
  skills: string[];
}

export interface Skill {
  name: string;
  icon: string;
  iconUrl?: string;
  category: 'languages' | 'frontend' | 'backend' | 'architecture' | 'ai' | 'data' | 'tools' | 'design';
  color?: string;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location?: string;
  logo?: string;
  description: string;
}

export interface PortfolioData {
  name: string;
  handle: string;
  title: string;
  tagline: string;
  subtitle: string;
  status: string;
  meetingLink: string;
  email: string;
  resumeUrl: string;
  socials: {
    twitter: string;
    linkedin: string;
    github: string;
    instagram: string;
  };
  githubFollowers: number;
  projects: Project[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  skills: Skill[];
  bio: {
    intro: string;
    details: string;
    recentProject: {
      name: string;
      description: string;
      url: string;
      status: 'completed';
    };
    closing: string;
  };
  colophon: {
    craftedBy: string;
    inspiredBy: Array<{ name: string; url: string }>;
    builtWith: Array<{ name: string; url?: string }>;
  };
}
