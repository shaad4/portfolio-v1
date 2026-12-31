'use client';

import { LinkIcon } from '@/components/ui/LinkIcon';
import { CopyEmail } from '@/components/ui/CopyEmail';
import { SkeletonImage } from '@/components/ui/SkeletonImage';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { AvatarFacts } from './AvatarFacts';
import styles from './Hero.module.css';

export function Hero({ onStack }: { onStack: () => void }) {
  const { name, title, email, resumeUrl, socials } = portfolioData;
  return (
    <header className={styles.profile}>
      <AvatarFacts />
      <h1 data-blueprint="">{name}</h1>
      <button type="button" data-blueprint="" className={styles.role} onClick={onStack} title="Explore my stack">
        {title}
      </button>
      <div className={styles.intro}>
        <p data-blueprint="">
          <span className={styles.available}>Open to work</span>
          <span className={styles.full}>I build web interfaces and AI agents from{' '}</span>
          <span className={styles.place} data-pressable>Kerala, India
            <span aria-hidden="true"><SkeletonImage src="/kerala.webp" width={196} height={98} sizes="192px" alt="" /></span>
          </span><span className={styles.full}>.</span>
        </p>
        <p data-blueprint="" className={styles.full}>
          I built <Link scroll={false} href="/work/relay">
            Relay<span className={styles.relay} aria-hidden><SkeletonImage src="/relay-icon.png" width={48} height={44} alt="" /></span>
          </Link> so people can review AI actions before they run, and{' '}
          <Link scroll={false} href="/work/groven">
            Groven<span aria-hidden><SkeletonImage src="/groven-icon.png" width={32} height={32} alt="" /></span>
          </Link> to keep client projects in one place.
        </p>
      </div>
      <nav data-blueprint="" className={styles.actions} aria-label="Contact and profiles">
        <div className={styles.invite}>
          <a href="#connect" aria-haspopup="dialog">
            <svg className={styles.envelope} viewBox="0 0 24 24" width="19" height="19" fill="none"
              stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
              <path d="M3 8 12 2l9 6" />
              <g>
                <rect x="5.5" y="5" width="13" height="13" rx="1.5" />
                <path d="M9 8h6m-6 3h4" />
              </g>
              <path d="M3 8v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8l-9 6Z" />
              <path d="M3 8V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1l-9 6Z" />
            </svg>
            <span>Send <span className={styles.full}>me </span>a note</span>
          </a>
          <span className={styles.available}>Open to work</span>
        </div>
        <div className={styles.links}>
          <a className={styles.resume} href={resumeUrl} target="_blank" rel="noopener">
            Résumé <LinkIcon kind="resume" /><span className={styles.pdf}>PDF</span>
          </a>
          <div className={styles.contact}>
            <a href={`mailto:${email}`}><Mail aria-hidden />{email}</a>
            <CopyEmail />
          </div>
          <a href={socials.linkedin} className={styles.social} aria-label="LinkedIn">
            <span className={styles.full}>LinkedIn</span> <LinkIcon kind="linkedin" />
          </a>
          <div className={styles.github}>
            <a href={socials.github} className={styles.social} aria-label="GitHub">
              <span className={styles.full}>GitHub</span> <LinkIcon kind="github" />
            </a>
            <Link className={styles.activity} href="#github-graph" prefetch={false}>
              <svg aria-hidden="true" viewBox="0 0 62 26" fill="none" stroke="currentColor" strokeLinecap="round">
                <path d="M60 12C43 24 34 22 33 14C32 5 44 2 41 11C37 23 13 21 2 8M3 16 2 8l9-1"/>
              </svg>
              See activity
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
