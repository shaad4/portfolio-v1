'use client';

import { useMemo, useState, type PointerEvent } from 'react';
import { FlagTriangleRight } from 'lucide-react';
import type { ContributionDay } from '@/types';
import styles from './GithubGraph.module.css';

const range = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

function landscape(weeks: { days: ContributionDay[] }[]) {
  const totals = weeks.map(week => week.days.reduce((n, day) => n + day.count, 0));
  const max = Math.max(...totals);
  // Each summit is one real week. Round the joins without overshooting the data.
  const dx = 600 / totals.length;
  const points = weeks.map(({ days }, index) => ({
    count: totals[index],
    dates: range.formatRange(new Date(days[0].date), new Date(days[days.length - 1].date)),
    x: (index + .5) * dx,
    y: 116 - 88 * totals[index] / (max || 1),
  }));
  const path = points.map(({ x, y }, i) => {
    if (!i) return `M0 ${y} L${x} ${y}`;
    const control = x - dx / 2;
    return `C${control} ${points[i - 1].y} ${control} ${y} ${x} ${y}`;
  }).join(' ') + ` H600`;
  const months = weeks.flatMap(week => week.days).filter(day => day.date.endsWith('-15')).slice(-12);
  return { points, peak: totals.indexOf(max), path, months };
}

export function ContributionRidge({ weeks }: { weeks: { days: ContributionDay[] }[] }) {
  const { points, peak, path, months } = useMemo(() => landscape(weeks), [weeks]);
  const [selected, setSelected] = useState(peak);
  const week = points[selected];
  const count = `${week.count} contribution${week.count === 1 ? '' : 's'}`;
  function scrub(event: PointerEvent<HTMLInputElement>) {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const index = Math.floor((event.clientX - left) * points.length / width);
    setSelected(Math.max(0, Math.min(points.length - 1, index)));
  }

  return (
    <div className={styles.ridge}>
      <div className={styles.plot}>
        <svg viewBox="0 0 600 120" preserveAspectRatio="none" width="100%" height="100%" aria-hidden="true">
          <defs>
            <linearGradient id="mist" x2="0" y2="1">
              <stop stopColor="var(--summit)" />
              <stop offset="1" stopColor="var(--foothill)" />
            </linearGradient>
            <pattern id="speckle" width="4" height="4" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r=".72" fill="var(--pine)" opacity=".45" />
            </pattern>
          </defs>
          {[28, 72, 116].map(y => (
            <path key={y} d={`M0 ${y}h600`} stroke="var(--border-main)" strokeDasharray="2 4" />
          ))}
          <path d={`${path} V120 H0 Z`} fill="url(#mist)" />
          <path d={`${path} V120 H0 Z`} fill="url(#speckle)" />
          {[.82, .62, .42, .22].map(scale => (
            <path key={scale} d={`${path} V120 H0 Z`} fill="var(--pine)" fillOpacity=".24"
              transform={`translate(0 ${120 * (1 - scale)}) scale(1 ${scale})`} />
          ))}
          <path d={path} fill="none" stroke="var(--pine)" strokeWidth="1.6" />
          <path d={`M${week.x} ${week.y}V120`} stroke="var(--text-main)" strokeDasharray="2 2" />
        </svg>
        <span className={styles.pin} style={{ left: week.x / 6 + '%', top: week.y / 1.2 + '%' }}>
          {selected === peak && <FlagTriangleRight size={17} aria-hidden="true" />}
        </span>
        <div className={styles.readout} data-right={week.x < 300}>
          <span>{week.dates}</span>
          <strong>{count}</strong>
          {selected === peak && <span>Peak week</span>}
        </div>
        <input type="range" min="0" max={points.length - 1} value={selected}
          aria-label="Weekly GitHub contributions" aria-valuetext={`${week.dates}, ${count}`}
          onChange={event => setSelected(event.currentTarget.valueAsNumber)}
          onPointerMove={scrub} onPointerDown={scrub}
          onPointerLeave={event => {
            if (event.pointerType === 'mouse' && !event.currentTarget.matches(':focus-visible')) setSelected(peak);
          }}
          onBlur={() => setSelected(peak)}
        />
      </div>
      <div className={styles.months} aria-hidden="true">
        {months.map(day => <span key={day.date}>{range.format(new Date(day.date)).slice(0, 3)}</span>)}
      </div>
    </div>
  );
}
