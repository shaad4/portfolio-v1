'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ArrowUpRight, RefreshCw, X } from 'lucide-react';
import { PixelShaad } from '@/components/ui/PixelShaad';
import { techFacts, type TechFact } from '@/data/techFacts';
import { createFactDeck, factDay } from '@/lib/factDeck';
import styles from './AvatarFacts.module.css';

export function AvatarFacts() {
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const deck = useRef(createFactDeck(techFacts));
  const [fact, setFact] = useState<TechFact | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let timer: number;
    let requestedDay: number;

    async function refresh() {
      const now = Date.now();
      const { day, nextMidnight } = factDay(now);
      if (day === requestedDay) return;
      requestedDay = day;
      window.clearTimeout(timer);
      timer = window.setTimeout(refresh, nextMidnight - now + 50);

      try {
        const response = await fetch('/api/facts', { signal: controller.signal });
        if (!response.ok) return;
        const data = await response.json();
        if (data.day === day && Array.isArray(data.facts)) deck.current.add(day, data.facts);
      } catch {
        // The daily selection of bundled facts is always available.
      }
    }

    refresh();
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
      controller.abort();
    };
  }, []);

  function next() {
    setFact(deck.current.draw(factDay(Date.now()).day));
    setOpen(true);
  }

  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!open) return;

    function dismissOutside(event: Event) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    }

    const controller = new AbortController();
    const options = { capture: true, signal: controller.signal };
    document.addEventListener('pointerdown', dismissOutside, options);
    document.addEventListener('focusin', dismissOutside, options);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') close();
    }, options);
    return () => controller.abort();
  }, [open]);

  return (
    <div className={styles.avatar} ref={root}>
      <button type="button" ref={trigger} className={styles.trigger} aria-expanded={open}
        aria-controls={id} onClick={next}
        aria-label={open ? 'Did you know? Show another tech fact' : 'Did you know? Show a tech fact'}>
        <PixelShaad key={fact?.url} talking={open} />
        <span className={styles.hint} aria-hidden="true">
          <svg viewBox="0 0 42 26" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <path d="M40 5C29 3 11 4 3 22m-1-9 1 10 10-5" />
          </svg>
          Did you know?
        </span>
      </button>
      <div id={id} hidden={!open} className={styles.bubble}>
        {open && fact && (
          <>
            <div className={styles.heading}>
              <svg width="17" height="17" viewBox="0 0 17 17" fill="currentColor" aria-hidden="true">
                <path d="M6 2h2v3h2v2h3v2h-3v2H8v3H6v-3H4V9H1V7h3V5h2zM14 0h1v2h2v1h-2v2h-1V3h-2V2h2zM14 12h1v1h1v1h-1v1h-1v-1h-1v-1h1z" />
              </svg>
              {fact.topic}
              <button type="button" aria-label="Close fact" onClick={close}><X size={17} /></button>
            </div>
            <p key={fact.url}>{fact.text}</p>
            <div className={styles.actions}>
              <a href={fact.url} target="_blank" rel="noopener noreferrer" aria-label={`Source: ${fact.source} (opens in a new tab)`}>
                {fact.source} <ArrowUpRight size={14} />
              </a>
              <button type="button" onClick={next}><RefreshCw size={13} /> Next fact</button>
            </div>
          </>
        )}
      </div>
      <span role="status" className="sr-only">{open && fact?.text}</span>
    </div>
  );
}
