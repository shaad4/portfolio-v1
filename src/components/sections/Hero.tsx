'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check, Copy, FileText } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { Football } from './Football';
import styles from './Hero.module.css';

export function Hero({ onStack }: { onStack: () => void }) {
  const { name, title, email, resumeUrl, socials } = portfolioData;
  const [status, setStatus] = useState('');
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(''), 2200);
    return () => clearTimeout(timer);
  }, [status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Copied!');
    } catch {
      setStatus('Select the address to copy');
    }
  }

  return (
    <header className={styles.profile}>
      <Football />
      <h1>{name}</h1>
      <button type="button" className={styles.role} onClick={onStack} title="Explore my stack">
        {title}
      </button>
      <div className={styles.intro}>
        <p>
          I build web interfaces and AI agents from{' '}
          <span className={styles.place}>Kerala, India
            <span aria-hidden="true"><Image src="/kerala.webp" width={196} height={98} alt="" /></span>
          </span>.
        </p>
        <p>
          I built <Link scroll={false} href="/work/relay">Relay</Link> so people can review AI actions before they run, and{' '}
          <Link scroll={false} href="/work/groven">Groven</Link> to keep client projects in one place.
        </p>
      </div>
      <div className={styles.invite}>
        <a href="#connect" aria-haspopup="dialog">
          <span className={styles.envelope} aria-hidden="true" />
          Send me a note
        </a>
        <span className={styles.available}>Open to work</span>
      </div>
      <nav className={styles.links} aria-label="Contact and profiles">
        <a href={resumeUrl} target="_blank" rel="noopener">Résumé <ArrowUpRight /><span className={styles.pdf}><FileText /> PDF</span></a>
        <div className={styles.contact}>
          <a href={`mailto:${email}`}>{email}</a>
          <button type="button" onClick={copyEmail} aria-label="Copy email address">
            {status === 'Copied!' ? <Check /> : <Copy />}
            <span role="status">{status}</span>
          </button>
        </div>
        <a href={socials.linkedin}>LinkedIn <ArrowUpRight /></a>
        <div className={styles.github}>
          <a href={socials.github}>GitHub <ArrowUpRight /></a>
          <a className={styles.activity} href="#github-graph">
            <svg aria-hidden="true" viewBox="0 0 62 26" fill="none" stroke="currentColor" strokeLinecap="round">
              <path d="M60 12C43 24 34 22 33 14C32 5 44 2 41 11C37 23 13 21 2 8M3 16 2 8l9-1"/>
            </svg>
            see activity
          </a>
        </div>
      </nav>
    </header>
  );
}
