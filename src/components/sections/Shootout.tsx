'use client';

import { Scorecard } from './Scorecard';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { penaltyGame, rounds, type Aim, type Result } from './penalty';
import { clamp } from './keeper';
import styles from './Football.module.css';

const targets = ['far left', 'left', 'center', 'right', 'far right'];

export default function Shootout() {
  const pitch = useRef<HTMLCanvasElement>(null);
  const net = useRef<HTMLDivElement>(null);
  const game = useRef<ReturnType<typeof penaltyGame> | null>(null);
  const pointer = useRef<number | null>(null);
  const [shots, setShots] = useState<Result[]>([]);
  const [busy, setBusy] = useState(false);
  const [charging, setCharging] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const goals = shots.filter(shot => shot.goal).length;
  const perfect = goals === rounds;

  useEffect(() => {
    if (perfect) window.dispatchEvent(new Event('portfolio:perfect'));
  }, [perfect]);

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
        {result && !perfect && <div className={styles.cheer} aria-hidden="true">
          {message} <span>{result.speed} km/h</span>
        </div>}
      </div>
      <Scorecard shots={shots} result={result} charging={charging} onReplay={() => {
        game.current?.reset();
        setShots([]);
        setBusy(false);
        setResult(null);
        net.current?.querySelectorAll('button')[2].focus();
      }} />
    </>
  );
}
