'use client';

import { useEffect, useRef, type PointerEvent, type Ref } from 'react';
import { burstDuration, drawBurst, drawCracks, fragments } from './blockEffects';
import { backwaterScene } from './backwaterScene';
import { silhouette } from './backwaterWorld';
import styles from './BlockBurst.module.css';

const holdTime = 520;
const repeatDelay = 1100;
const firmPressure = .75;

type Point = { x: number; y: number };

function vibrate() {
  try {
    navigator.vibrate?.(24);
  } catch {
    // Some embedded browsers expose the API but block it at runtime.
  }
}

type Props = {
  night: boolean;
  onTap: (point: Point) => void;
  /** Return true to keep mining while the pointer stays down. */
  onBlast: (keyboard: boolean) => boolean;
  terrainRef: Ref<HTMLButtonElement>;
};

export function BlockBurst({ onTap, onBlast, night, terrainRef }: Props) {
  const terrain = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof backwaterScene> | null>(null);

  useEffect(() => {
    const current = backwaterScene(terrain.current!);
    scene.current = current;
    return () => current.dispose();
  }, []);
  useEffect(() => scene.current?.setNight(night), [night]);

  const canvas = useRef<HTMLCanvasElement>(null);
  const outline = useRef<SVGSVGElement>(null);
  const frame = useRef(0);
  const press = useRef<(Point & { id: number; firm: boolean; blasted: boolean }) | null>(null);
  const repeat = useRef(0);
  const pendingPulse = useRef<number | null>(null);

  useEffect(() => {
    function stop() {
      window.clearTimeout(repeat.current);
      cancelAnimationFrame(frame.current);
      if (canvas.current) canvas.current.width = 1;
      press.current = null;
      pendingPulse.current = null;
    }
    window.addEventListener('blur', stop);
    return () => {
      window.removeEventListener('blur', stop);
      stop();
    };
  }, []);

  function pointAt(event: PointerEvent<HTMLButtonElement>) {
    const world = scene.current, ground = terrain.current, mark = outline.current;
    if (!world || !ground || !mark) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const pixel = bounds.width / ground.width;
    const target = world.pick((event.clientX - bounds.left) / pixel, (event.clientY - bounds.top) / pixel);
    if (target.id.startsWith('sky/')) {
      mark.style.display = 'none';
      return;
    }
    mark.style.display = 'block';
    mark.style.width = 48 * pixel + 'px';
    mark.style.left = target.x * pixel + 'px';
    mark.style.top = target.y * pixel + 'px';
  }

  function start(x: number, y: number, pointer?: number, duration = holdTime) {
    const layer = canvas.current!;
    const ctx = layer.getContext('2d');
    const world = scene.current;
    const ground = terrain.current;
    if (!ctx || !world || !ground) return;
    outline.current!.style.display = 'none';
    const bounds = layer.parentElement!.getBoundingClientRect();
    const pixel = bounds.width / ground.width;
    const target = world.strikeAt((x - bounds.left) / pixel, (y - bounds.top) / pixel);
    if (!target) return;
    cancelAnimationFrame(frame.current);
    const size = Math.max(196, 384 * pixel);
    const scale = pixel * 480 / size;
    layer.style.width = size + 'px';
    layer.style.left = target.x * pixel + 'px';
    layer.style.top = target.y * pixel + 'px';
    layer.width = layer.height = Math.round(size * Math.min(devicePixelRatio, 2));
    ctx.setTransform(layer.width / 480, 0, 0, layer.height / 480, layer.width / 2, layer.height * .6);

    const shape = target.id.startsWith('sky/') ? new Path2D('M-16 -16h32v32h-32Z') : world.face;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const burst = () => {
      const cluster = world.cluster(target);
      if (press.current) press.current.blasted = true;
      if (!cluster.length) return;
      window.dispatchEvent(new Event('portfolio:burst'));
      if (!reduced) {
        // A first touch can unlock vibration only on release.
        if (pointer !== undefined && navigator.userActivation?.hasBeenActive === false) {
          pendingPulse.current = pointer;
        } else vibrate();
      }
      const pieces = reduced ? null : fragments(ground, target, cluster, scale);
      world.mine(cluster, reduced);
      const keepDigging = onBlast(pointer === undefined);
      if (keepDigging && pointer !== undefined) {
        repeat.current = window.setTimeout(() => start(x, y, pointer, 0), repeatDelay);
      }
      ctx.clearRect(-240, -288, 480, 480);
      if (!pieces) return;
      const begin = performance.now();
      const render = (now: number) => {
        const time = Math.max(0, now - begin) / burstDuration;
        ctx.clearRect(-240, -288, 480, 480);
        if (time >= 1) return;
        drawBurst(ctx, pieces, time);
        frame.current = requestAnimationFrame(render);
      };
      render(begin);
    };

    if (pointer === undefined || duration === 0) return burst();
    const begin = performance.now();
    const charge = (now: number) => {
      const progress = (now - begin) / duration;
      if (progress >= 1) return burst();
      drawCracks(ctx, progress, shape, scale);
      frame.current = requestAnimationFrame(charge);
    };
    charge(begin);
  }

  function cancel(event: PointerEvent<HTMLButtonElement>) {
    if (pendingPulse.current === event.pointerId) pendingPulse.current = null;
    const point = press.current;
    if (point?.id !== event.pointerId) return;
    window.clearTimeout(repeat.current);
    press.current = null;
    if (point.blasted) return;
    cancelAnimationFrame(frame.current);
    canvas.current!.width = 1;
  }

  return (
    <>
      <canvas className={styles.landscape} ref={terrain} aria-hidden />
      <button type="button" ref={terrainRef} className={styles.terrain} data-silent=""
        aria-label="Hold to break blocks in the Kerala backwaters"
        onContextMenu={event => event.preventDefault()}
        onPointerDown={event => {
          if (event.button !== 0 || !event.isPrimary || press.current) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          // Some touchscreens report maximum pressure for every contact, even a tap.
          const firm = event.pressure >= firmPressure;
          const duration = event.pointerType === 'touch' ? 185 : 0;
          press.current = { id: event.pointerId, x: event.clientX, y: event.clientY, firm, blasted: false };
          start(event.clientX, event.clientY, event.pointerId, firm ? duration : holdTime);
        }}
        onPointerMove={event => {
          if (!event.buttons && event.pointerType === 'mouse') return pointAt(event);
          const point = press.current;
          if (point?.id !== event.pointerId) return;
          if (Math.hypot(event.clientX - point.x, event.clientY - point.y) > 14) cancel(event);
          else if (!point.blasted && !point.firm && event.pressure >= firmPressure) start(point.x, point.y, point.id, 0);
        }}
        onPointerUp={event => {
          if (pendingPulse.current === event.pointerId) {
            pendingPulse.current = null;
            vibrate();
          }
          const point = press.current;
          if (point?.id !== event.pointerId) return;
          cancel(event);
          if (point.blasted) return;
          const rect = event.currentTarget.getBoundingClientRect();
          onTap({ x: (point.x - rect.left) / rect.width, y: (point.y - rect.top) / rect.height });
        }}
        onPointerCancel={cancel} onLostPointerCapture={cancel}
        onKeyDown={event => {
          if (event.key === 'Enter' && event.repeat) event.preventDefault();
        }}
        onClick={event => {
          // Keyboard and assistive activation don't require a timed hold.
          if (event.detail !== 0 || press.current) return;
          const box = event.currentTarget.getBoundingClientRect();
          start(box.left + box.width * .13, box.top + box.height * .85);
        }}>
        <svg ref={outline} className={styles.outline} viewBox="-24 -25 48 50" aria-hidden="true">
          <path d={silhouette} vectorEffect="non-scaling-stroke" />
        </svg>
        <canvas ref={canvas} width={1} height={1} aria-hidden />
      </button>
    </>
  );
}
