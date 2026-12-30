import Image from 'next/image';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import styles from './Hero.module.css';

export function Hero() {
  const { name, title, email, resumeUrl, socials } = portfolioData;
  return (
    <header className={styles.profile}>
      <Image className={styles.mark} src="/favicon.svg" alt="" width={44} height={56} />
      <div>
        <h1>{name}</h1>
        <p className={styles.role}>{title}</p>
      </div>

      <Image
        className={styles.landscape}
        src="/kerala.webp"
        alt="A houseboat on the Kerala backwaters at sunset"
        width={1152}
        height={576}
        unoptimized
        loading="eager"
      />
      <div className={styles.location}>
        <span><MapPin size={16} /> Kerala, India</span>
        <span><span className={styles.dot} />Open to work</span>
      </div>

      <div className={styles.intro}>
        <p>I build web apps and AI agents.</p>
        <p>
          I made <a href="#project-relay">Relay</a> to automate workflows and{' '}
          <a href="#project-groven">Groven</a> to help teams work with clients.
        </p>
      </div>
      <div className={styles.actions}>
        <a className={styles.resume} href={resumeUrl} target="_blank" rel="noopener" aria-label="View résumé (PDF)">
          Résumé <ArrowUpRight size={17} />
        </a>
        <a href={`mailto:${email}`}><Mail size={17} /> Email me</a>
      </div>
      <div className={styles.socials}>
        <a href={socials.github}>GitHub <ArrowUpRight size={16} /></a>
        <a href={socials.linkedin}>LinkedIn <ArrowUpRight size={16} /></a>
      </div>

      <svg className={styles.signature} aria-hidden="true" viewBox="0 0 110 56" fill="none"
        stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M36 14C53-6 5 13 6 27c1 8 28-9 27-3C32 31 1 52 2 44c1-5 23-11 37-13"/>
        <path d="M28 35C44 16 54 1 48 4S32 27 29 35c12-14 5 1 12-5 9-12 10-4 8-6-5-2-11 13 1-1-5 11 7-5 11-2-4-3-13 14 1-1-5 12 6-4 11-2-6-2-12 16 0-1L84 2C60 37 75 22 84 16M13 50Q54 31 106 30"/>
      </svg>
    </header>
  );
}
