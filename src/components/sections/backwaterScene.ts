import { height, landscape, silhouette, unit } from './backwaterWorld';
import { painter, type Gap } from './voxelPaint';

const repairDelay = 10_000;

export function backwaterScene(canvas: HTMLCanvasElement) {
  const face = new Path2D(silhouette);
  const context = canvas.getContext('2d')!;
  const gaps = new Map<string, Gap>();
  const timers = new Map<string, number>();
  let night = false;
  let blocks: ReturnType<typeof landscape> = [];
  let paint: ReturnType<typeof painter> | undefined;

  function redraw() {
    paint = painter(context, blocks, night);
    paint(gaps);
  }
  function resize() {
    if (!canvas.clientHeight) return;
    const width = Math.round(height * canvas.clientWidth / canvas.clientHeight);
    if (width === canvas.width && paint) return;
    canvas.height = height;
    canvas.width = width;
    blocks = landscape(canvas.width);
    redraw();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  function pick(x: number, y: number) {
    // Test in reverse paint order so a second hold can mine a newly exposed face.
    for (let i = blocks.length - 1; i >= 0; i--) {
      const block = blocks[i];
      const dx = x - block.x, dy = y - block.y - unit / 2;
      if (Math.abs(dx) > 24 || Math.abs(dy) > 25 || gaps.has(block.id)) continue;
      if (context.isPointInPath(face, dx, dy)) {
        return { id: block.id, x: block.x, y: block.y + unit / 2 };
      }
    }
    // Snap the backdrop to a grid too, including the water under the boat.
    const col = Math.floor(x / unit), row = Math.floor(y / unit);
    return { id: 'sky/' + col + '/' + row, x: (col + .5) * unit, y: (row + .5) * unit };
  }

  return {
    pick,
    face,
    setNight(value: boolean) {
      night = value;
      if (paint) redraw();
    },
    mine(target: ReturnType<typeof pick>, reduced: boolean) {
      const { id } = target;
      const gap = { ...target, progress: 0 };
      window.clearTimeout(timers.get(id));
      gaps.set(id, gap);
      paint?.(gaps);

      // No animation loop while the ground is still. Each gap keeps its own
      // timer, including when another block breaks or the light changes.
      function repair() {
        gap.progress += reduced ? 1 : .25;
        if (gap.progress >= 1) {
          gaps.delete(id);
          timers.delete(id);
        } else timers.set(id, window.setTimeout(repair, 75));
        paint?.(gaps);
      }
      timers.set(id, window.setTimeout(repair, repairDelay));
    },
    dispose() {
      observer.disconnect();
      timers.forEach(timer => window.clearTimeout(timer));
    },
  };
}
