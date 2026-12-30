'use client';

import { memo, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '@/components/ui/GithubIcon';
import { portfolioData } from '@/data/portfolioData';
import type { ContributionDay } from '@/types';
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
        {weeks.map(({ days: [first] }, column) => {
          const day = new Date(first.date);
          if (day.getUTCDate() > 7 || column > weeks.length - 3) return null;
          return (
            <span key={first.date} style={{ left: `${100 * column / weeks.length}%` }}>
              {dateLabel.format(day).slice(0, 3)}
            </span>
          );
        })}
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
  useLayoutEffect(() => {
    const scroller = viewport.current;
    if (scroller) scroller.scrollLeft = scroller.scrollWidth;
  }, []);

  function showDay(cell: EventTarget) {
    if (!(cell instanceof HTMLButtonElement) || !cell.ariaLabel || !viewport.current) return;
    const rect = cell.getBoundingClientRect();
    const frame = viewport.current.getBoundingClientRect();
    setHint({ text: cell.ariaLabel, x: rect.left + rect.width / 2 - frame.left, y: rect.top - frame.top });
  }

  return (
    <div className={styles.wrapper}>
      <div
        className={styles.viewport}
        ref={viewport}
        onPointerOver={event => { if (event.pointerType === 'mouse') showDay(event.target); }}
        onPointerLeave={event => { if (event.pointerType === 'mouse') setHint(null); }}
        onTouchMove={() => setHint(null)}
        onWheel={() => setHint(null)}
        onFocus={event => showDay(event.target)}
        onClick={event => showDay(event.target)}
        onKeyDown={event => { if (event.key === 'Escape') setHint(null); }}
        onBlur={() => setHint(null)}
      >
        <Heatmap weeks={weeks} />
      </div>
      {hint && (
        <span
          aria-hidden="true"
          className={styles.hint}
          style={{ left: `clamp(0px, ${hint.x}px - 7rem, 100% - 14rem)`, top: hint.y }}
        >
          {hint.text}
        </span>
      )}
    </div>
  );
}

export function GithubGraph() {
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
      <div className={styles.heading}>
        <h2>
          {data ? <>{data.totalContributions.toLocaleString('en-US')} contributions <span>in the last year</span></>
            : 'GitHub activity'}
        </h2>
        <a href={portfolioData.socials.github} aria-label="View shaad4 on GitHub">
          <GithubIcon /> shaad4 <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
      {data ? <Calendar weeks={data.weeks} /> : (
        <p role="status" className={styles.message}>
          {unavailable ? 'Activity is temporarily unavailable.' : 'Loading contributions…'}
        </p>
      )}
    </section>
  );
}
