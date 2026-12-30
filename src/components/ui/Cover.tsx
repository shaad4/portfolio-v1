import { SkeletonImage } from '@/components/ui/SkeletonImage';
import { Asterisk, CarFront } from 'lucide-react';
import type { Project } from '@/types';
import styles from './Cover.module.css';

function RouteMap() {
  return (
    <svg className={styles.map} viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="blocks" width="71" height="52" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
          <rect width="71" height="52" fill="#fff" />
          <path fill="#edede9" d="M2 2h23v31H2zM28 2h17v31H28zM48 2h21v31H48zM2 36h43v14H2zM48 36h21v14H48z"/>
          <path stroke="#dededa" strokeWidth="4" fill="none" d="M8 9h11v7M8 24h6m20-4v7m21-19v8h8M9 43h13m10 0h7m15 0h7"/>
        </pattern>
        <path id="trip" d="M47 168 110 140Q115 138 112 132L100 105Q97 98 104 95L198 53Q204 50 208 56L239 110Q242 115 248 112L275 100" />
      </defs>
      <rect width="320" height="240" fill="url(#blocks)" />
      <g fill="#bae0ad" stroke="white" strokeWidth="3">
        <path d="M11 37 79 8 98 51 30 80zM253 180l55-25 24 55-55 25zM14 205l64-28 32 76H36Z"/>
      </g>
      <path d="M120 265Q146 161 221 153T336 44" fill="none" stroke="#a6d7f6" strokeWidth="39"/>
      <g fill="none" stroke="#fff" strokeWidth="8">
        <path d="M-5 191 330 42M-13 139 310 -5M-10 73 177 -10M158 -8 310 250M12 -10 140 264M54 254 330 132"/>
        <use href="#trip" />
      </g>
      <use href="#trip" stroke="#1c75ec" strokeWidth="5" strokeLinejoin="round" fill="none" />
      <circle cx="47" cy="168" r="7" stroke="white" strokeWidth="3" fill="#2278ec" />
      <circle cx="47" cy="168" r="14" fill="#2278ec" opacity=".2" className={styles.pulse} />
      <g transform="translate(275 99)">
        <path d="M0 1C-4-5-14-12-14-20A14 14 0 1 1 14-20C14-12 4-5 0 1" fill="#fc563f"/>
        <circle cy="-20" r="5" fill="white"/>
      </g>
      <g className={styles.car}>
        <rect x="-18" y="-9" width="36" height="18" rx="6" fill="#191c21" stroke="#fff" strokeWidth="1.6"/>
        <path d="M-12-6H8L12 0 8 6H-12Z" fill="#747c80"/>
        <rect x="-9" y="-7" width="15" height="14" rx="3" fill="#24262a"/>
        <path d="M-16-6v4m0 4v4" stroke="#fb4d44" strokeWidth="2"/>
      </g>
    </svg>
  );
}

function GrovenOverview() {
  const trend = 'M0 47C13 47 15 34 28 34S44 43 56 39S72 17 86 17S103 29 115 26S131 8 146 8';

  return (
    <div className={styles.dashboard}>
      <div className={styles.clients}>
        <SkeletonImage src="/groven-icon.png" alt="" width={32} height={32} />
        Clients
        <svg viewBox="0 0 16 4" fill="currentColor">
          <circle cx="2" cy="2" r="1.5" /><circle cx="8" cy="2" r="1.5" /><circle cx="14" cy="2" r="1.5" />
        </svg>
      </div>
      <div className={styles.total}>
        24
        <span>
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 10 10 2M3 2h7v7" />
          </svg>
          12%
        </span>
      </div>
      <svg className={styles.trend} viewBox="0 0 154 58" fill="none">
        <defs>
          <linearGradient id="client-growth" x2="0" y2="1">
            <stop stopColor="#36d09b" stopOpacity=".46" />
            <stop offset="1" stopColor="#36d09b" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 10H150M0 30H150M0 50H150" stroke="#dae5df" strokeDasharray="3 3" />
        <path d={trend + 'V58H0Z'} fill="url(#client-growth)" />
        <path d={trend} stroke="currentColor" strokeLinecap="round" strokeWidth="3.3" />
        <circle cx="146" cy="8" r="8" fill="currentColor" opacity=".18" />
        <circle cx="146" cy="8" r="4.7" fill="currentColor" stroke="white" strokeWidth="1.8" />
      </svg>
    </div>
  );
}

function Tickets() {
  return (
    <div className={styles.tickets}>
      {['Meetup', 'MetUps'].map(title => (
        <div key={title} className={styles.ticket}>
          <span><Asterisk strokeWidth={3.5} /> {title}</span>
          <strong>Design &amp; Code</strong>
          <small>KOCHI, IN</small>
          <i />
        </div>
      ))}
    </div>
  );
}

const photos: Partial<Record<Project['id'], string>> = {
  relay: '/projects/motion.webp',
  groven: '/projects/grove.webp',
  shoeverse: '/projects/stride.webp',
  loop: '/projects/loop.webp',
};

export function Cover({ id, compact }: { id: Project['id']; compact: boolean }) {
  const photo = photos[id];
  const sizes = compact ? '(max-width: 40rem) 24vw, 160px' : '(max-width: 40rem) calc(50vw - 27px), 300px';
  return (
    <div className={`${styles.cover} ${styles[id]}`} aria-hidden="true">
      {photo && (
        <SkeletonImage className={styles.photo} src={photo} alt="" fill sizes={sizes}
          loading={!compact && (id === 'relay' || id === 'groven') ? 'eager' : 'lazy'} />
      )}
      {id === 'relay' && (
        <span className={styles.relayLogo}>
          <SkeletonImage src="/relay-icon.png" width={48} height={44} alt="" />Relay
        </span>
      )}
      {id === 'groven' && (
        <>
          <span className={styles.groveLogo}>Groven</span>
          <GrovenOverview />
        </>
      )}
      {id === 'hired' && <><RouteMap /><span className={styles.driver}><CarFront /> HireD</span></>}
      {id === 'metups' && <Tickets />}
      {id === 'shoeverse' && <span className={styles.shoeLogo}>Shoeverse</span>}
      {id === 'loop' && (
        <>
          <span className={styles.loopLogo}>Loop</span>
          <svg className={styles.spark} viewBox="0 0 48 40" fill="none">
            <path d="m8 24-2-14m13 18L31 6m-2 30 14-6" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </>
      )}
    </div>
  );
}
