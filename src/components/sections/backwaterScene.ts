import { adjacent, backdrop, height, horizon, landscape, silhouette, unit, type Block, type Target } from './backwaterWorld';
import { painter } from './voxelPaint';

const repairDelay = 10_000;

export function backwaterScene(canvas: HTMLCanvasElement) {
  const face = new Path2D(silhouette);
  const context = canvas.getContext('2d')!;
  const gaps = new Map<string, Target>();
  const timers = new Set<number>();
  let night = false;
  let blocks: Block[] = [];
  let byId = new Map<string, Block>();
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
    byId = new Map(blocks.map(block => [block.id, block]));
    redraw();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  function center(block: Block): Target {
    return { id: block.id, x: block.x, y: block.y + unit / 2 };
  }

  function pick(x: number, y: number) {
    // Test in reverse paint order so a second hold can mine a newly exposed face.
    for (let i = blocks.length - 1; i >= 0; i--) {
      const block = blocks[i];
      const dx = x - block.x, dy = y - block.y - unit / 2;
      if (Math.abs(dx) > 24 || Math.abs(dy) > 25 || gaps.has(block.id)) continue;
      if (context.isPointInPath(face, dx, dy)) {
        return center(block);
      }
    }
    // Snap the backdrop to a grid too, including the water under the boat.
    return backdrop(x, y);
  }

  // A sustained press digs through stacked faces first. Once it reaches a
  // hole in the backdrop, chip away at the closest intact edge instead.
  function strikeAt(x: number, y: number) {
    const target = pick(x, y);
    if (!gaps.has(target.id)) return target;
    for (let distance = 1; distance <= 6; distance++) {
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const u = x + dx * distance * unit, v = y + dy * distance * unit;
        if (u < 0 || u >= canvas.width || v < 0 || v >= height) continue;
        if (!gaps.has(backdrop(u, v).id)) return pick(u, v);
      }
    }
  }

  function neighbors(cell: Target) {
    const block = byId.get(cell.id);
    const result: Target[] = [];
    if (block) {
      for (const id of adjacent(block)) {
        const next = byId.get(id);
        if (next && !gaps.has(id)) result.push(center(next));
      }
    } else {
      for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
        const next = backdrop(cell.x + dx * unit, cell.y + dy * unit);
        if (next.x < 0 || next.x > canvas.width || next.y < 0 || next.y > height) continue;
        if ((cell.y < horizon) === (next.y < horizon)) result.push(next);
      }
    }
    return result;
  }

  function cluster(target: Target) {
    // Expand through touching faces, not through unrelated blocks that
    // overlap in the projection. Prioritise the closest cells in each ring.
    const seen = new Set([target.id]);
    const result = gaps.has(target.id) ? [] : [target];
    const distance = (cell: Target) => Math.hypot(cell.x - target.x, cell.y - target.y);
    let ring = [target];
    for (let depth = 0; depth < 2; depth++) {
      ring = ring.flatMap(neighbors).filter(cell => {
        if (seen.has(cell.id)) return false;
        seen.add(cell.id);
        return true;
      });
      ring.sort((a, b) => distance(a) - distance(b));
      result.push(...ring.filter(cell => !gaps.has(cell.id)));
    }
    return result.slice(0, 13);
  }

  return {
    pick,
    strikeAt,
    cluster,
    face,
    setNight(value: boolean) {
      night = value;
      if (paint) redraw();
    },
    mine(cluster: Target[], reduced: boolean) {
      if (!cluster.length) return;
      for (const cell of cluster) gaps.set(cell.id, cell);
      paint?.(gaps);

      // One timer per blast. Rebuild from the outside in, batching each
      // step so unrelated holes keep their deadlines and the ground rests.
      const batch = reduced ? cluster.length : Math.ceil(cluster.length / 4);
      function queueRepair(delay: number) {
        const timer = window.setTimeout(() => {
          timers.delete(timer);
          for (const cell of cluster.splice(-batch)) gaps.delete(cell.id);
          paint?.(gaps);
          if (cluster.length) queueRepair(75);
        }, delay);
        timers.add(timer);
      }
      queueRepair(repairDelay);
    },
    dispose() {
      observer.disconnect();
      timers.forEach(timer => window.clearTimeout(timer));
    },
  };
}
