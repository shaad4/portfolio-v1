'use client';

import { useId, useState } from 'react';
import { CarFront, Flag, Navigation, RotateCcw } from 'lucide-react';
import styles from './HiredPreview.module.css';

const route = 'M86 220 158 188 Q174 181 167 165 L161 151 Q154 135 170 128 L296 72 Q314 64 322 82 L387 228 Q395 246 413 238 L565 170';
const stages = {
  ready: { status: 'At pickup', action: 'Start trip', icon: Navigation },
  driving: { status: 'En route', action: 'Finish trip', icon: Flag },
  arrived: { status: 'Arrived', action: 'Replay', icon: RotateCcw },
};

export function HiredPreview() {
  const blocks = useId();
  const [stage, setStage] = useState<keyof typeof stages>('ready');
  const { status, action, icon: ActionIcon } = stages[stage];

  return (
    <div className={styles.preview} data-stage={stage}>
      <svg viewBox="0 0 660 400" className={styles.map} aria-hidden="true">
        <defs>
          <pattern id={blocks} width="149" height="98" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
            <rect width="149" height="98" fill="#fff" />
            <path fill="#edede9" d="M3 3h38v51H3zM46 3h59v51H46zM110 3h36v51h-36zM3 59h75v36H3zM83 59h63v36H83z"/>
            <path stroke="#dededa" strokeWidth="7" fill="none" d="M12 41V14h18M57 13h35v16H76M59 29v13h35M121 13v12m0 10v9h15M15 84h12m11-12h29m26 0h11v12m12 0h18V69"/>
          </pattern>
        </defs>
        <rect width="660" height="400" fill={`url(#${blocks})`} />
        <g fill="#bae0ad" stroke="#fff" strokeWidth="5">
          <path d="M-17 68 87 22 110 75 75 90 86 115 17 146Z"/>
          <path d="M210 196 296 158 326 225 240 263Z"/>
          <path d="M461 298 606 234 637 303 593 323 610 362 509 406Z"/>
        </g>
        <path d="M225 430C268 291 465 345 438 210S512 113 502-24" fill="none" stroke="#a6d7f6" strokeWidth="60"/>
        <g fill="none" stroke="#fff" strokeWidth="12">
          <path d="M-20 267 165 185M126 74 277 414M-24 214 462-2M287 3 466 405M21 5 198 403M115 370 686 116M567-18 685 248M392 402 676 276"/>
          <path d={route} />
        </g>
        <path d={route} stroke="#1c75ec" strokeWidth="8" fill="none"/>
        <circle cx="86" cy="220" r="22" fill="#2278ec" opacity=".2"/>
        <circle cx="86" cy="220" r="12" fill="#2278ec" stroke="white" strokeWidth="5"/>
        <g transform="translate(565 170)">
          <ellipse rx="12" ry="4" fill="#151d3326"/>
          <path d="M0 0C-7-8-23-22-23-34A23 23 0 1 1 23-34C23-22 7-8 0 0" fill="#fc563f"/>
          <circle cy="-34" r="8" fill="white"/>
        </g>
        <g className={styles.car} style={{ offsetPath: `path("${route}")` }}
          onAnimationEnd={() => setStage('arrived')}>
          <rect x="-25" y="-13" width="50" height="26" rx="8" fill="#191c21" stroke="#fff" strokeWidth="2.5"/>
          <path d="M-18-9H12Q18 0 12 9H-18Z" fill="#8d959d"/>
          <rect x="-13" y="-10" width="19" height="20" rx="4" fill="#24262a"/>
          <path d="M-22-7v5m0 4v5" stroke="#fb4d44" strokeWidth="3"/>
          <path d="M21-8v4m0 8v4" stroke="#fff" strokeWidth="2.5"/>
        </g>
      </svg>
      <div className={styles.panel}>
        <CarFront aria-hidden="true" />
        <div>Trip demo<strong role="status">{status}</strong></div>
        <button type="button" onClick={() => setStage(stage === 'driving' ? 'arrived' : 'driving')}>
          <ActionIcon size={15} aria-hidden="true" />
          {action}
        </button>
      </div>
    </div>
  );
}
