'use client';

import { useEffect, useRef, type PointerEvent } from 'react';
import { burstDuration, drawBurst, drawCracks, fragments } from './blockEffects';
import { backwaterScene } from './backwaterScene';
import styles from './BlockBurst.module.css';

const holdTime = 520;
const firmPressure = .75;

type Point = { x: number; y: number };

function vibrate() {
  try {
    navigator.vibrate?.(24);
  } catch {
    // Some embedded browsers expose the API but block it at runtime.
  }
}

export function BlockBurst({ onTap, night }: { night: boolean; onTap: (point: Point) => void }) {
  const terrain = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof backwaterScene> | null>(null);

  useEffect(() => {
    const current = backwaterScene(terrain.current!);
    scene.current = current;
    return () => current.dispose();
  }, []);
  useEffect(() => scene.current?.setNight(night), [night]);

  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);
  const press = useRef<(Point & { id: number; firm: boolean }) | null>(null);
  const pendingPulse = useRef<number | null>(null);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function start(x: number, y: number, pointer?: number, duration = holdTime) {
    const layer = canvas.current!;
    const ctx = layer.getContext('2d');
    const world = scene.current;
    const ground = terrain.current;
    if (!ctx || !world || !ground) return;
    cancelAnimationFrame(frame.current);
    const bounds = layer.parentElement!.getBoundingClientRect();
    const pixel = bounds.width / ground.width;
    const target = world.pick((x - bounds.left) / pixel, (y - bounds.top) / pixel);
    const size = Math.max(196, 384 * pixel);
    const scale = pixel * 480 / size;
    layer.style.width = size + 'px';
    layer.style.left = target.x * pixel + 'px';
    layer.style.top = target.y * pixel + 'px';
    layer.width = layer.height = Math.round(size * Math.min(devicePixelRatio, 2));
    ctx.setTransform(layer.width / 480, 0, 0, layer.height / 480, layer.width / 2, layer.height * .6);

    const outline = target.id.startsWith('sky/') ? new Path2D('M-16 -16h32v32h-32Z') : world.face;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function burst() {
      press.current = null;
      window.dispatchEvent(new Event('portfolio:burst'));
      if (!reduced) {
        // A first touch can unlock vibration only on release.
        if (pointer !== undefined && navigator.userActivation?.hasBeenActive === false) {
          pendingPulse.current = pointer;
        } else vibrate();
      }
      const pieces = reduced ? null : fragments(ground!, target.x, target.y, scale);
      world!.mine(target, reduced);
      ctx!.clearRect(-240, -288, 480, 480);
      if (!pieces) return;
      const begin = performance.now();
      function render(now: number) {
        const time = Math.max(0, now - begin) / burstDuration;
        ctx!.clearRect(-240, -288, 480, 480);
        if (time >= 1) return;
        drawBurst(ctx!, pieces!, time);
        frame.current = requestAnimationFrame(render);
      }
      render(begin);
    }

    if (pointer === undefined || duration === 0) return burst();
    press.current = { id: pointer, x, y, firm: duration < holdTime };
    const begin = performance.now();
    function charge(now: number) {
      const progress = (now - begin) / duration;
      if (progress >= 1) return burst();
      drawCracks(ctx!, progress, outline, scale);
      frame.current = requestAnimationFrame(charge);
    }
    charge(begin);
  }

  function cancel(event: PointerEvent<HTMLButtonElement>) {
    if (pendingPulse.current === event.pointerId) pendingPulse.current = null;
    if (press.current?.id !== event.pointerId) return;
    press.current = null;
    cancelAnimationFrame(frame.current);
    canvas.current!.width = 1;
  }

  return (
    <>
      <canvas className={styles.landscape} ref={terrain} aria-hidden />
      <button type="button" className={styles.terrain} data-silent=""
        aria-label="Hold to break blocks in the Kerala backwaters"
        onContextMenu={event => event.preventDefault()}
        onPointerDown={event => {
          if (event.button !== 0 || !event.isPrimary) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          // Some touchscreens report maximum pressure for every contact, even a tap.
          const firm = event.pressure >= firmPressure;
          const duration = event.pointerType === 'touch' ? 185 : 0;
          start(event.clientX, event.clientY, event.pointerId, firm ? duration : holdTime);
        }}
        onPointerMove={event => {
          const point = press.current;
          if (point?.id !== event.pointerId) return;
          if (Math.hypot(event.clientX - point.x, event.clientY - point.y) > 14) cancel(event);
          else if (!point.firm && event.pressure >= firmPressure) start(point.x, point.y, point.id, 0);
        }}
        onPointerUp={event => {
          if (pendingPulse.current === event.pointerId) {
            pendingPulse.current = null;
            vibrate();
          }
          const point = press.current;
          if (point?.id !== event.pointerId) return;
          cancel(event);
          const rect = event.currentTarget.getBoundingClientRect();
          onTap({ x: (point.x - rect.left) / rect.width, y: (point.y - rect.top) / rect.height });
        }}
        onPointerCancel={cancel} onLostPointerCapture={cancel}
        onClick={event => {
          // Keyboard and assistive activation don't require a timed hold.
          if (event.detail !== 0) return;
          const box = event.currentTarget.getBoundingClientRect();
          start(box.left + box.width * .5, box.top + box.height * .68);
        }}>
        <canvas ref={canvas} width={1} height={1} aria-hidden />
      </button>
    </>
  );
}
