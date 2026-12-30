'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { penaltyGame, rounds, type Aim, type Result } from './penalty';
import { clamp } from './keeper';
import styles from './Football.module.css';

const targets = ['far left', 'left', 'center', 'right', 'far right'];

function Shootout() {
  const pitch = useRef<HTMLCanvasElement>(null);
  const net = useRef<HTMLDivElement>(null);
  const game = useRef<ReturnType<typeof penaltyGame> | null>(null);
  const pointer = useRef<number | null>(null);
  const [shots, setShots] = useState<Result[]>([]);
  const [busy, setBusy] = useState(false);
  const [charging, setCharging] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const goals = shots.filter(shot => shot.goal).length;
  const finished = shots.length === rounds;
  const message = result && (result.goal ? 'Goal!' : 'Saved!');

  useEffect(() => {
    const match = penaltyGame(pitch.current!, outcome => {
      setShots(previous => [...previous, outcome]);
      setResult(outcome);
      window.dispatchEvent(new Event(outcome.goal ? 'portfolio:goal' : 'portfolio:save'));
    }, () => {
      setBusy(false);
      setResult(null);
    });
    game.current = match;
    return () => match.dispose();
  }, []);

  function shoot(point: Aim) {
    if (!game.current?.shoot(point)) return;
    setBusy(true);
    setCharging(false);
    window.dispatchEvent(new Event('portfolio:kick'));
  }

  function aimAt(event: PointerEvent<HTMLButtonElement>) {
    const box = net.current!.getBoundingClientRect();
    // Keep the full ball inside the frame, including taps right along the post.
    return {
      x: clamp(54 + 312 * (event.clientX - box.left) / box.width, 66, 354),
      y: clamp(60 + 96 * (event.clientY - box.top) / box.height, 73, 145),
    };
  }

  function cancel() {
    pointer.current = null;
    setCharging(false);
    game.current?.cancel();
  }

  return (
    <>
      <div className={styles.field}>
        <canvas ref={pitch} width={1260} height={840} aria-hidden="true" />
        <div ref={net} className={styles.net} role="group" aria-label="Shoot at the goal" data-charging={charging}>
          {targets.map((position, index) => {
            const spot = { x: 54 + (index + .5) * 312 / targets.length, y: 108 };
            return (
              <button key={position} type="button" data-silent="" aria-label={`Shoot ${position}`}
                aria-disabled={busy} onContextMenu={event => event.preventDefault()}
                onPointerDown={event => {
                  if (busy || !event.isPrimary || event.button !== 0) return;
                  pointer.current = event.pointerId;
                  event.currentTarget.setPointerCapture(event.pointerId);
                  setCharging(true);
                  game.current?.aim(aimAt(event));
                }}
                onPointerMove={event => {
                  if (pointer.current === event.pointerId) game.current?.aim(aimAt(event));
                }}
                onPointerUp={event => {
                  if (pointer.current !== event.pointerId) return;
                  pointer.current = null;
                  shoot(aimAt(event));
                }}
                onPointerCancel={cancel}
                onLostPointerCapture={event => { if (pointer.current === event.pointerId) cancel(); }}
                onClick={event => { if (!event.detail) shoot(spot); }}
                onKeyDown={event => {
                  if (busy) return;
                  if (event.key === ' ' && !event.repeat) {
                    setCharging(true);
                    game.current?.aim(spot);
                  }
                  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                  event.preventDefault();
                  const next = index + (event.key === 'ArrowRight' ? 1 : -1);
                  net.current?.querySelectorAll('button')[next]?.focus();
                }}
                onBlur={() => { if (charging && pointer.current === null) cancel(); }}
              />
            );
          })}
        </div>
        {result && <div className={styles.cheer} aria-hidden="true">
          {message} <span>{result.speed} km/h</span>
        </div>}
      </div>
      <div className={styles.board}>
        <div role="status" aria-atomic="true">
          <span className="sr-only">{message} {result && `${result.speed} kilometres per hour.`} {shots.length} of {rounds} taken. </span>
          {finished ? `${goals} / ${rounds} goals` : charging ? 'Release to shoot' : 'Tap to shoot · Hold for power'}
        </div>
        <span className={styles.pips} aria-hidden="true">
          {Array.from({ length: rounds }, (_, i) => (
            <i key={i} data-goal={shots[i]?.goal}>{shots[i] && (shots[i].goal ? <Check /> : <X />)}</i>
          ))}
        </span>
        {finished && (
          <button type="button" className={styles.again} onClick={() => {
            game.current?.reset();
            setShots([]);
            setBusy(false);
            setResult(null);
            net.current?.querySelectorAll('button')[2].focus();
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
            <strong>Penalty shootout</strong><span>{rounds} shots</span>
            <button type="button" aria-label="Close shootout" onClick={() => dialog.current?.close()}><X size={19} /></button>
          </div>
          {playing && <Shootout />}
        </div>
      </dialog>
    </>
  );
}
