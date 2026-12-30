import { ArrowUpRight, FileText, Globe, Mail } from 'lucide-react';
import { GithubIcon } from './GithubIcon';
import styles from './LinkIcon.module.css';

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="3.3" fill="#0a66c2" />
      <circle cx="5.55" cy="5.65" r="2" fill="white" />
      <path d="M4 9h3.2v11H4zm5.7 0h3.1v1.5h.05C13.5 9.4 14.6 8.7 16.2 8.7c3.3 0 4 2.1 4 5.1V20h-3.3v-5.5c0-1.5-.1-2.8-1.9-2.8s-2 1.4-2 2.8V20H9.7Z" fill="white" />
    </svg>
  );
}

const icons = { github: GithubIcon, linkedin: LinkedInIcon, web: Globe, resume: FileText, email: Mail };

export function LinkIcon({ kind }: { kind: keyof typeof icons }) {
  const Icon = icons[kind];
  return (
    <span className={styles.mark} data-kind={kind} aria-hidden="true">
      <ArrowUpRight />
      <Icon />
    </span>
  );
}
