'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check, Copy, FileText } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import styles from './Hero.module.css';

function PaperPlane() {
  const [flying, setFlying] = useState(false);
  return (
    <button type="button" aria-label="Fly a paper plane" className={styles.flight}
      onClick={() => setFlying(true)} onAnimationEnd={() => setFlying(false)} data-flying={flying}>
      <svg aria-hidden="true" className={styles.trail} viewBox="0 0 148 90" fill="none">
        <path d="M0 71C55 94 121 61 86 38C52 17 36 92 130 23" stroke="currentColor" strokeDasharray="3 5" strokeLinecap="round" />
      </svg>
      <svg className={styles.plane} viewBox="0 0 60 52" aria-hidden="true">
        <path d="M1 20 59 2 17 30Z" fill="#96c5ff"/>
        <path d="m17 30 42-28-32 32-9 14Z" fill="#265fd3"/>
        <path d="m18 48 8-17 13 7Z" fill="#163883"/>
        <path d="M23 30 59 2 44 48Z" fill="#5495ff"/>
        <path d="M23 30 59 2 39 20Z" fill="#accfff"/>
      </svg>
    </button>
  );
}

export function Hero({ onStack }: { onStack: () => void }) {
  const { name, title, email, resumeUrl, socials } = portfolioData;
  const [status, setStatus] = useState('');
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
      <PaperPlane />
      <h1>{name}</h1>
      <button type="button" className={styles.role} onClick={onStack} title="Explore my stack">
        {title}
      </button>
      <div className={styles.intro}>
        <p>
          I build web apps and AI agents from{' '}
          <span className={styles.place}>Kerala, India
            <span aria-hidden="true"><Image src="/kerala.webp" width={196} height={98} alt="" /></span>
          </span>.
        </p>
        <p>
          I made <Link scroll={false} href="/work/relay">Relay</Link> to connect AI workflows with human decisions, and{' '}
          <Link scroll={false} href="/work/groven">Groven</Link> to help teams work with clients.
        </p>
        <p>
          I’m <a className={styles.available} href={`mailto:${email}`}>open to work</a>. If you’re hiring, I’d love to hear from you.
        </p>
      </div>
      <nav className={styles.links} aria-label="Contact and profiles">
        <a href={resumeUrl} target="_blank" rel="noopener">Résumé <ArrowUpRight /><span className={styles.pdf}><FileText /> PDF</span></a>
        <div className={styles.contact}>
          <a href={`mailto:${email}`}>{email}</a>
          <button type="button" onClick={copyEmail} aria-label="Copy email address">
            {status === 'Copied!' ? <Check /> : <Copy />}
            <span role="status" key={status} onAnimationEnd={() => setStatus('')}>{status}</span>
          </button>
        </div>
        <a href={socials.linkedin}>LinkedIn <ArrowUpRight /></a>
        <a href={socials.github}>GitHub <ArrowUpRight /></a>
      </nav>
    </header>
  );
}
