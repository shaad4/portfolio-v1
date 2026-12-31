import { useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import styles from './Blueprint.module.css';

function guides(edges: number[], limit: number) {
  const lines: number[] = [];
  for (const edge of edges.sort((a, b) => a - b)) {
    if (edge >= 0 && edge <= limit && edge - (lines.at(-1) ?? -4) > 3) lines.push(edge);
  }
  return lines;
}

// Measure only at selection time. Loading a saved Blue theme should be still.
export function measureBlueprint() {
  const width = document.documentElement.clientWidth;
  const height = window.innerHeight;
  const blocks = document.querySelectorAll<HTMLElement>(
    '[data-blueprint], #projects [role=tablist], #github-graph, #panel :is(h2,h3,p,ul,figure)',
  );
  const boxes = Array.from(blocks).flatMap(element => {
    if (element.parentElement?.closest('[data-blueprint], ul')) return [];
    const rect = element.getBoundingClientRect();
    if (!rect.width || !rect.height || rect.top >= height || rect.bottom <= 0 ||
      rect.left >= width || rect.right <= 0 || getComputedStyle(element).visibility === 'hidden') return [];
    const x = Math.round(rect.left), y = Math.round(rect.top);
    const delay = Math.max(0, Math.round(120 + 420 * y / height + 120 * x / width));
    return [{ element, x, y, w: Math.round(rect.width), h: Math.round(rect.height), delay }];
  });

  // Every baseline gets a horizontal guide. Run verticals through shared
  // alignments and the outside of the gallery, never through a masonry gap.
  const rows = guides(boxes.flatMap(box => [box.y, box.y + box.h]), height);
  const edges = new Map<number, number>();
  const cards = [];
  for (const { element, x, w } of boxes) {
    if (element.dataset.blueprint === 'card') {
      cards.push(x, x + w);
      continue;
    }
    for (const edge of [x, x + w]) {
      const column = 4 * Math.round(edge / 4);
      edges.set(column, (edges.get(column) ?? 0) + 1);
    }
  }
  const shared = Array.from(edges.keys()).filter(x => edges.get(x)! > 1);
  if (cards.length) shared.push(Math.min(...cards), Math.max(...cards));
  return { width, height, top: window.scrollY, rows, columns: guides(shared, width), boxes };
}

type Plan = ReturnType<typeof measureBlueprint>;

export function Blueprint({ plan, onFinish }: { plan: Plan; onFinish: () => void }) {
  const { width, height, top, rows, columns, boxes } = plan;
  useLayoutEffect(() => {
    const animations = boxes.map(({ element, delay }) => element.animate(
      [{ opacity: 0, filter: 'blur(6px)' }, { opacity: 1, filter: 'blur(0)' }],
      { delay: delay + 200, duration: 520, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards' },
    ));
    window.addEventListener('resize', onFinish);
    return () => {
      animations.forEach(animation => animation.cancel());
      window.removeEventListener('resize', onFinish);
    };
  }, [boxes, onFinish]);

  return createPortal(
    <svg aria-hidden="true" className={styles.guides} style={{ top }} width={width} height={height}
      fill="none" stroke="currentColor" strokeDasharray="3 4"
      onAnimationEnd={event => { if (event.target === event.currentTarget) onFinish(); }}>
      {rows.map(y => (
        <line key={y} className={styles.row} x2={width} y1={y + .5} y2={y + .5}
          style={{ animationDelay: Math.round(260 * y / height) + 'ms' }} />
      ))}
      {columns.map(x => (
        <line key={x} className={styles.column} x1={x + .5} x2={x + .5} y2={height}
          style={{ animationDelay: Math.round(200 * x / width) + 'ms' }} />
      ))}
      {boxes.map(({ x, y, w, h, delay }) => (
        <rect key={`${x},${y}`} x={x + .5} y={y + .5} width={w - 1} height={h - 1} rx={6}
          style={{ animationDelay: delay + 'ms' }} />
      ))}
    </svg>,
    document.body,
  );
}
