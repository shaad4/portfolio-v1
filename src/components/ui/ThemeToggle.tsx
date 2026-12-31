'use client';

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { flushSync } from 'react-dom';
import { Check } from 'lucide-react';
import { themes, usePortfolioTheme } from '@/providers/ThemeProvider';
import { Blueprint, measureBlueprint } from './Blueprint';
import styles from './ThemeToggle.module.css';

type Theme = (typeof themes)[number];

function Crystal({ size, className }: { size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="-10 -10 20 20" className={className}
      aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round">
      {[0, 60, 120, 180, 240, 300].map(angle => (
        <path key={angle} transform={`rotate(${angle})`} d="M0 0V-5M-2.3 -8L0 -5 2.3 -8" />
      ))}
    </svg>
  );
}

export function ThemeToggle() {
  const { current, setTheme } = usePortfolioTheme();
  const next = themes[(themes.indexOf(current) + 1) % themes.length];
  const [open, setOpen] = useState(false);
  const [plan, setPlan] = useState<ReturnType<typeof measureBlueprint> | null>(null);
  const clearPlan = useCallback(() => setPlan(null), []);
  const picker = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const reveal = useRef<ViewTransition | null>(null);
  const touch = useRef(false);
  const leaveTimer = useRef<number>(undefined);
  const groupId = useId();

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (event.target instanceof Node && !picker.current?.contains(event.target)) setOpen(false);
    }
    function escape(event: globalThis.KeyboardEvent) {
      if (event.key !== 'Escape') return;
      if (picker.current?.contains(document.activeElement)) trigger.current?.focus({ preventScroll: true });
      setOpen(false);
    }
    const controller = new AbortController();
    const options = { signal: controller.signal, capture: true };
    document.addEventListener('pointerdown', dismiss, options);
    document.addEventListener('focusin', dismiss, options);
    document.addEventListener('keydown', escape, options);
    return () => {
      controller.abort();
      window.clearTimeout(leaveTimer.current);
    };
  }, [open]);

  function finishReveal() {
    const root = document.documentElement;
    root.removeAttribute('data-theme-reveal');
    root.style.removeProperty('--wipe-center');
    root.style.removeProperty('--wipe-radius');
    reveal.current = null;
  }

  function choose(theme: Theme, origin: HTMLButtonElement) {
    if (reveal.current) {
      reveal.current.skipTransition();
      finishReveal();
    }
    if (theme === current) return;
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPlan(theme.id === 'blueprint' && !reduced ? measureBlueprint() : null);
    if (theme.id === 'blueprint' || reduced || !document.startViewTransition) {
      setTheme(theme.id);
      return;
    }

    // The wipe begins at the actual control, including when a swatch is used.
    const rect = origin.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty('--wipe-center', `${x}px ${y}px`);
    root.style.setProperty('--wipe-radius', `${radius}px`);
    root.setAttribute('data-theme-reveal', '');
    const transition = document.startViewTransition(() => {
      // An interrupted transition still calls its update callback.
      if (reveal.current === transition) flushSync(() => setTheme(theme.id));
    });
    // A snapshot can generate a spurious pointerleave even when the mouse
    // stays over the picker. Only close if it actually moved outside.
    reveal.current = transition;
    let cursor: PointerEvent | undefined;
    function track(event: PointerEvent) {
      if (event.pointerType === 'mouse') cursor = event;
    }
    document.addEventListener('pointermove', track);
    void transition.finished.then(() => {
      document.removeEventListener('pointermove', track);
      if (reveal.current !== transition) return;
      finishReveal();
      if (cursor && !picker.current?.contains(document.elementFromPoint(cursor.clientX, cursor.clientY))) {
        setOpen(false);
      }
    });
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    const index = themes.indexOf(current);
    const positions: Record<string, number> = {
      ArrowDown: index + 1, ArrowRight: index + 1, ArrowUp: index - 1, ArrowLeft: index - 1,
      Home: 0, End: themes.length - 1,
    };
    if (!(event.key in positions)) return;
    event.preventDefault();
    if (!open) {
      setOpen(true);
      return;
    }
    const target = (positions[event.key] + themes.length) % themes.length;
    const button = picker.current!.querySelectorAll<HTMLButtonElement>('[role=radio]')[target];
    button.focus({ preventScroll: true });
    choose(themes[target], button);
  }

  return (
    <div ref={picker} className={styles.picker} data-open={open} onKeyDown={navigate}
      onPointerEnter={event => {
        if (event.pointerType !== 'mouse') return;
        window.clearTimeout(leaveTimer.current);
        setOpen(true);
      }}
      onPointerLeave={event => {
        if (event.pointerType !== 'mouse' || reveal.current) return;
        leaveTimer.current = window.setTimeout(() => {
          if (!picker.current?.querySelector(':focus-visible')) setOpen(false);
        }, 150);
      }}
      onFocus={event => {
        if (!document.documentElement.hasAttribute('data-touch-input') && event.target.matches(':focus-visible')) setOpen(true);
      }}>
      {plan && current.id === 'blueprint' && <Blueprint plan={plan} onFinish={clearPlan} />}
      <button ref={trigger} type="button" className={styles.trigger} aria-controls={groupId} aria-expanded={open}
        aria-label={`Switch to ${next.id} theme`}
        onPointerDown={event => { touch.current = event.pointerType !== 'mouse'; }}
        onClick={event => {
          if (touch.current && event.detail) setOpen(value => !value);
          else choose(next, event.currentTarget);
        }}>
        <span className={styles.ring} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="7.9" stroke="currentColor" strokeWidth="1.65" />
          </svg>
          <span />
        </span>
        <Crystal className={styles.flake} size={20} />
      </button>
      <div id={groupId} className={styles.options} role="radiogroup" aria-label="Theme" inert={!open}>
        {themes.map(theme => (
          <button key={theme.id} type="button" role="radio" aria-label={theme.label}
            aria-checked={current === theme} tabIndex={current === theme ? 0 : -1}
            className={styles.option} data-color={theme.id}
            onClick={event => choose(theme, event.currentTarget)}>
            <span className={styles.swatch} aria-hidden="true">
              {theme.id === 'winter' ? <Crystal size={16} /> : current === theme && <Check size={14} strokeWidth={2.5} />}
            </span>
            <span className={styles.label} aria-hidden="true">{theme.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
