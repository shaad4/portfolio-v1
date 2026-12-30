'use client';

import { LinkIcon } from '@/components/ui/LinkIcon';
import { memo, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { Grid3X3, Mountain } from 'lucide-react';
import { GithubIcon } from '@/components/ui/GithubIcon';
import { portfolioData } from '@/data/portfolioData';
import type { ContributionDay } from '@/types';
import { ActivitySkeleton } from './ActivitySkeleton';
import { ContributionRidge } from './ContributionRidge';
import styles from './GithubGraph.module.css';

interface GraphData {
  totalContributions: number;
  weeks: { days: ContributionDay[] }[];
}

const dateLabel = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});

const Heatmap = memo(function Heatmap({ weeks }: Pick<GraphData, 'weeks'>) {
  const days = weeks.flatMap(week => week.days);
  // Mid-month dates keep partial months at either edge from crowding the labels.
  const months = days.filter(day => day.date.endsWith('-15')).slice(-12);
  const [selected, setSelected] = useState(days.length - 1);

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const destinations: Record<string, number> = {
      ArrowLeft: index - 7, ArrowRight: index + 7, ArrowUp: index - 1, ArrowDown: index + 1,
      Home: 0, End: days.length - 1,
    };
    if (!(event.key in destinations)) return;
    event.preventDefault();
    const next = Math.max(0, Math.min(days.length - 1, destinations[event.key]));
    const button = event.currentTarget.parentElement!.children[next] as HTMLButtonElement;
    button.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
    button.focus({ preventScroll: true });
  }

  return (
    <div className={styles.calendar}>
      <div className={styles.months} aria-hidden="true">
        {months.map(({ date }) => (
          <span key={date}>{dateLabel.format(new Date(date)).slice(0, 3)}</span>
        ))}
      </div>
      <div
        className={styles.days}
        role="group"
        aria-label="Daily contributions. Use up and down to move a day, left and right to move a week."
        style={{ gridTemplateColumns: `repeat(${weeks.length}, 1fr)` }}
      >
        {days.map(({ date, count, level }, index) => (
          <button
            key={date}
            type="button"
            data-level={level}
            style={index === 0 ? { gridRowStart: new Date(date).getUTCDay() + 1 } : undefined}
            aria-label={`${count} contribution${count === 1 ? '' : 's'} on ${dateLabel.format(new Date(date))}`}
            tabIndex={index === selected ? 0 : -1}
            onFocus={() => setSelected(index)}
            onKeyDown={event => move(event, index)}
          />
        ))}
      </div>
    </div>
  );
});

function Calendar({ weeks }: Pick<GraphData, 'weeks'>) {
  const viewport = useRef<HTMLDivElement>(null);
  const [hint, setHint] = useState<{ text: string; x: number; y: number } | null>(null);

  useEffect(() => {
    const dismiss = () => setHint(null);
    window.addEventListener('resize', dismiss);
    return () => window.removeEventListener('resize', dismiss);
  }, []);

  function showDay(cell: EventTarget | null) {
    if (!(cell instanceof HTMLButtonElement) || !cell.ariaLabel || !viewport.current?.contains(cell)) return;
    const rect = cell.getBoundingClientRect();
    const frame = viewport.current.getBoundingClientRect();
    setHint({ text: cell.ariaLabel, x: rect.left + rect.width / 2 - frame.left, y: rect.top + rect.height / 2 - frame.top });
  }

  function scrub(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' || !event.buttons) return;
    // Touch events stay on the first cell even as a finger moves across the year.
    const cell = document.elementFromPoint(event.clientX, event.clientY);
    if (event.type === 'pointerdown' && cell instanceof HTMLButtonElement) cell.focus({ preventScroll: true });
    showDay(cell);
  }

  return (
    <div className={styles.wrapper}>
      <div
        ref={viewport}
        onPointerOver={event => { if (event.pointerType === 'mouse') showDay(event.target); }}
        onPointerLeave={event => { if (event.pointerType === 'mouse') setHint(null); }}
        onPointerDown={scrub}
        onPointerMove={scrub}
        onPointerCancel={() => setHint(null)}
        onWheel={() => setHint(null)}
        onFocus={event => showDay(event.target)}
        onClick={event => showDay(event.target)}
        onKeyDown={event => { if (event.key === 'Escape') setHint(null); }}
        onBlur={() => setHint(null)}
      >
        <Heatmap weeks={weeks} />
      </div>
      {hint && (
        <div aria-hidden="true" style={{ '--x': `${hint.x}px`, '--y': `${hint.y}px` } as CSSProperties}>
          <span className={styles.cursor} />
          <span className={styles.hint}>{hint.text}</span>
        </div>
      )}
    </div>
  );
}

export function GithubGraph() {
  const [daily, setDaily] = useState(false);
  const [data, setData] = useState<GraphData | null>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/github-graph', { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error('Calendar unavailable');
        const result: GraphData = await response.json();
        if (!controller.signal.aborted) setData(result);
      })
      .catch(() => { if (!controller.signal.aborted) setUnavailable(true); });
    return () => controller.abort();
  }, []);

  return (
    <section className={styles.activity} aria-label="GitHub activity" id="github-graph">
      {!data && !unavailable ? <ActivitySkeleton /> : (
        <>
          <div className={styles.heading}>
            <h2>
              <GithubIcon size={18} />
              {data ? <>{data.totalContributions.toLocaleString('en-US')} contributions</>
                : 'GitHub activity'}
            </h2>
            {data && (
              <div className={styles.views} role="group" aria-label="Contribution view">
                <button type="button" aria-pressed={!daily} onClick={() => setDaily(false)}><Mountain size={15} />Weekly</button>
                <button type="button" aria-pressed={daily} onClick={() => setDaily(true)}><Grid3X3 size={13} />Daily</button>
              </div>
            )}
          </div>
          {data ? (
            daily ? <Calendar weeks={data.weeks} /> : <ContributionRidge weeks={data.weeks} />
          ) : (
            <p role="status" className={styles.message}>
              Activity is temporarily unavailable.
            </p>
          )}
        </>
      )}
      <div className={styles.credit}>
        <span>Past year on GitHub</span>
        <a href={portfolioData.socials.github} aria-label="View shaad4 on GitHub">
          @shaad4 <LinkIcon kind="github" />
        </a>
      </div>
    </section>
  );
}
