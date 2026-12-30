'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import styles from './Football.module.css';

// Five equally spaced target centers inside the 312px net on a 420px pitch.
const targets = ['far left', 'left', 'center', 'right', 'far right'];
const keeperStops = ['50%', '24%', '66%', '37%', '80%'];
const rounds = keeperStops.length;

function Shootout() {
  const keeper = useRef<HTMLDivElement>(null);
  const net = useRef<HTMLDivElement>(null);
  const [aim, setAim] = useState<number | null>(null);
  const [shots, setShots] = useState<boolean[]>([]);
  const [result, setResult] = useState('');
  const current = result ? shots.length - 1 : shots.length;
  const goals = shots.filter(Boolean).length;
  const finished = shots.length === rounds;

  useEffect(() => {
    if (aim === null || finished) return;
    if (result) {
      const reset = window.setTimeout(() => {
        setAim(null);
        setResult('');
      }, 850);
      return () => window.clearTimeout(reset);
    }

    // Check the actual positions when the ball reaches the goal line.
    const arrival = window.setTimeout(() => {
      const gloves = keeper.current!.getBoundingClientRect();
      const shot = net.current!.children[aim].getBoundingClientRect();
      const center = shot.left + shot.width / 2;
      const goal = center < gloves.left || center > gloves.right;
      setShots(previous => [...previous, goal]);
      setResult(goal ? 'Goal!' : 'Saved!');
      if (goal) window.dispatchEvent(new Event('portfolio:goal'));
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 400);
    return () => window.clearTimeout(arrival);
  }, [aim, result, finished]);

  function shoot(index: number) {
    if (aim !== null) return;
    setAim(index);
    window.dispatchEvent(new Event('portfolio:kick'));
  }

  return (
    <>
      <div className={styles.field}>
        <div className={styles.keeper} ref={keeper} data-paused={!!result}
          style={{ left: keeperStops[current] }}
        />
        <div ref={net} className={styles.net} role="group" aria-label="Shoot at the goal">
          {targets.map((position, index) => (
            <button key={position} type="button" data-silent="" aria-label={`Shoot ${position}`}
              aria-disabled={aim !== null} onClick={() => shoot(index)}
              onKeyDown={event => {
                if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                event.preventDefault();
                const next = index + (event.key === 'ArrowRight' ? 1 : -1);
                net.current?.querySelectorAll('button')[next]?.focus();
              }}
            />
          ))}
        </div>
        <Image className={styles.ball} alt="" src="/matchball.webp" unoptimized width={56} height={56}
          data-flying={aim !== null} style={{ left: aim === null ? '50%' : (54 + (aim + .5) * 312 / targets.length) / 4.2 + '%' }} />
        {result && <div className={styles.cheer} aria-hidden>{result}</div>}
      </div>
      <div className={styles.board}>
        <div role="status" aria-atomic="true">
          <span className="sr-only">{result} {shots.length} of {rounds} taken. </span>
          {finished ? `${goals} / ${rounds} goals` : 'Tap the net to score'}
        </div>
        <span className={styles.pips} aria-hidden="true">
          {Array.from({ length: rounds }, (_, i) => (
            <i key={i} data-goal={shots[i]}>{i < shots.length && (shots[i] ? <Check /> : <X />)}</i>
          ))}
        </span>
        {finished && (
          <button type="button" className={styles.again} onClick={() => {
            net.current?.querySelectorAll('button')[2].focus();
            setShots([]);
            setAim(null);
            setResult('');
          }}>
            <RotateCcw size={15} /> Play again
          </button>
        )}
      </div>
    </>
  );
}

export function Football() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <>
      <button type="button" className={styles.kick} aria-label="Kick me! Play a penalty shootout" aria-haspopup="dialog"
        onClick={() => {
          setPlaying(true);
          dialog.current?.showModal();
        }}>
        <span className={styles.hint} aria-hidden="true">
          <svg viewBox="0 0 42 26" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <path d="M40 5C29 3 11 4 3 22m-1-9 1 10 10-5" />
          </svg>
          Kick me
        </span>
        <Image src="/matchball.webp" unoptimized width={40} height={40} alt="" draggable={false} />
      </button>
      <dialog ref={dialog} className={styles.dialog} aria-label="Penalty shootout"
        onClose={() => setPlaying(false)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <div className={styles.head}>
            <strong>Penalty shootout</strong><span>5 shots</span>
            <button type="button" aria-label="Close shootout" onClick={() => dialog.current?.close()}><X size={19} /></button>
          </div>
          {playing && <Shootout />}
        </div>
      </dialog>
    </>
  );
}
