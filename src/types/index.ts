export interface Project {
  id: 'relay' | 'groven' | 'hired' | 'metups' | 'loop' | 'shoeverse';
  listOnly?: boolean;
  title: string;
  category: string;
  highlight: string;
  description: string;
  liveUrl?: string;
  githubUrl?: string;
  tags: string[];
  notes: { heading: string; body: string }[];
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}
