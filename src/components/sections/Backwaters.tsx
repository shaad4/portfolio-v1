'use client';

import { useState } from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import styles from './Backwaters.module.css';

function KeralaScene() {
  const [sailing, setSailing] = useState(false);
  return (
    <button type="button" className={styles.scene} aria-label="Sail a houseboat across the Kerala backwaters"
      data-sailing={sailing} onClick={() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setSailing(!sailing);
        else setSailing(true);
      }}>
      <svg viewBox="0 0 1000 192" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="sky" x2="0" y2="1">
            <stop stopColor="var(--bg-body)" /><stop offset=".6" stopColor="var(--haze)" />
            <stop offset="1" stopColor="var(--horizon)" />
          </linearGradient>
          <linearGradient id="water" x2="0" y2="1">
            <stop stopColor="var(--lake)" /><stop offset="1" stopColor="var(--bg-body)" />
          </linearGradient>
          <radialGradient id="glow">
            <stop stopColor="var(--sun)" stopOpacity=".32" />
            <stop offset="1" stopColor="var(--sun)" stopOpacity="0" />
          </radialGradient>
          <path id="frond" d="M0 0Q23-23 46 3L34-3 37 1 28-5 32 0 21-6 24-2 16-5 17-2 9-3Z" />
          <g id="coconut">
            <path d="M-4 85Q11 41 0 0 14 38 2 85Z" />
            <use href="#frond"/><use href="#frond" transform="rotate(-38) scale(.78)"/>
            <use href="#frond" transform="rotate(28) scale(.86)"/>
            <use href="#frond" transform="rotate(61) scale(.65)"/>
            <use href="#frond" transform="scale(-.88 .9) rotate(-10)"/>
            <use href="#frond" transform="scale(-.8 .9) rotate(-56)"/>
            <use href="#frond" transform="scale(-1 1) rotate(21)"/>
            <use href="#frond" transform="scale(-.85 .85) rotate(53)"/>
          </g>
          <g id="island">
            <path d="M-140 127V99Q-85 90-63 102T-4 106Q31 92 53 108Q71 95 98 106Q114 105 123 115Q167 118 195 127Z"/>
            <use href="#coconut" transform="translate(7 63) rotate(-9) scale(.7)"/>
            <use href="#coconut" transform="translate(60 44) rotate(9) scale(.90)"/>
            <use href="#coconut" transform="translate(110 70) rotate(19) scale(.55)"/>
            <use href="#coconut" transform="translate(138 93) rotate(-8) scale(.36)"/>
          </g>
          <path id="egret" d="M0 0Q6-2 9 3Q11-3 18-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <g id="shore">
            <path fill="var(--far)" d="M0 120V64L67 89 147 53 231 82 261 75 317 96 355 89 401 105 461 92 493 102 566 75 615 83 704 43 775 65 854 56 922 80 1000 62V120Z"/>
            <path fill="var(--mid)" d="M0 122V81Q90 48 176 86T335 104Q384 92 445 111Q532 93 609 100T776 81Q882 57 1000 92V122Z"/>
            <g fill="var(--trees)">
              <use href="#island" transform="translate(241 66) scale(.45)"/>
              <use href="#island" transform="translate(754 76) scale(-.52 .36)"/>
              <path d="M0 121V100L226 110 333 117 438 119 664 113 845 100 1000 87V121Z"/>
            </g>
          </g>
        </defs>
        <path fill="url(#sky)" d="M0 0h1000v120H0z"/>
        <ellipse cx="438" cy="88" rx="152" ry="76" fill="url(#glow)" />
        <circle cx="438" cy="89" r="21" fill="var(--sun)" className={styles.sun}/>
        <g className={styles.stars} fill="var(--sun)">
          <path d="M453 61a18 18 0 1 1-24-22 18 18 0 0 0 24 22Z" />
          {[212, 274, 365, 395, 467, 488, 535, 569, 648, 709, 792].map((x, i) => (
            <circle cx={x} cy={23+(x*7)%37} key={x} r={i%3===0?1.6:1}/>
          ))}
        </g>
        <use href="#shore"/>
        <path fill="url(#water)" d="M0 120h1000v72H0z"/>
        <use href="#shore" opacity=".25" transform="translate(0 190) scale(1 -.58)"/>
        <g fill="var(--near)">
          <use className={styles.left} href="#island" />
          <use className={styles.right} href="#island" />
        </g>
        <g className={styles.birds}>
          <use href="#egret" x="535" y="46"/>
          <use href="#egret" transform="translate(560 54) scale(.72)"/>
          <use href="#egret" transform="translate(526 61) scale(.6)"/>
        </g>
        <g fill="none" strokeLinecap="round" className={styles.light}>
          <path stroke="var(--sun)" strokeWidth="2.5" d="M424 123h31m-32 5h20m7 1h10m-26 6h19m-38 5h23m-9 7h21m-13 8h10" />
          <path stroke="var(--mid)" d="M250 136h50m23-8h25m-13 14h28m271-9h60m-65 16h17m132-10h26m-99 1h39m-536 1h-51m-38 8h77m620-12h88m-133 8h83" />
        </g>
        <g className={styles.boat} onAnimationEnd={() => setSailing(false)}>
          <g transform="translate(535 134)">
            <path d="M-48-7Q-5 1 59-10Q47 0 41 0H-36Q-45-1-48-7" fill="var(--boat)"/>
            <path d="M-37-7V-19Q-33-31-19-31H7Q20-31 24-22L34-18V-7Z" fill="#bd7641"/>
            <path d="M-39-18Q-32-36-19-34H7Q22-34 26-21L36-17H-39" fill="#7a4e35"/>
            <path d="M-31-19h9v9h-9zm14 0h9v9h-9zm15 0h8v9h-8zm14 0h8v9h-8zm14 3h5v6h-5z" fill="var(--window)"/>
            <path d="M-43-8h82M-36-19h69M-29-25h49" stroke="#edb574" strokeWidth="2"/>
            <path d="M-42 5h91m-72 4h55m-64 4h29" stroke="var(--boat)" strokeLinecap="round" opacity=".28"/>
          </g>
        </g>
      </svg>
    </button>
  );
}

export function Backwaters() {
  return (
    <footer className={styles.footer}>
      <div className={styles.row}>
        <span>© {new Date().getFullYear()} Mohammed Shaad N</span>
        <a href="#connect" aria-haspopup="dialog"><Mail size={16} /> Write a note</a>
        <a href="#top">Back to top <ArrowUp size={14} /></a>
      </div>
      <KeralaScene />
    </footer>
  );
}
