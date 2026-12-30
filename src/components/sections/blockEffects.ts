import { horizon, type Target } from './backwaterWorld';

type Brush = CanvasRenderingContext2D;
type Axis = [number, number, number];

const tile = 16;
const radius = 96;
const gravity = 1500;
export const burstDuration = 1350;
const cracks = [
  [[0, 0], [-5, -6], [-13, -6], [-17, -16], [-22, -16], [-30, -31]],
  [[0, 0], [9, 1], [15, 7], [24, 7], [26, 5], [39, 8]],
  [[0, 0], [-3, 12], [-11, 16], [-11, 23], [-18, 29], [-19, 40]],
  [[9, 1], [15, -9], [15, -22], [21, -25], [22, -37]],
  [[15, 7], [12, 17], [25, 24], [25, 33]],
  [[-3, 12], [-20, 9], [-26, 16], [-40, 16]],
  [[-17, -16], [-13, -23], [-13, -39]],
  [[15, -9], [27, -17], [38, -17]],
  [[-20, 9], [-28, -2], [-38, -2]],
];

export function drawCracks(ctx: Brush, progress: number, path: Path2D, scale: number) {
  ctx.clearRect(-240, -288, 480, 480);
  ctx.save();
  ctx.scale(scale, scale);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#ffffffe0';
  ctx.stroke(path);
  ctx.clip(path);
  ctx.scale(.68, .68);
  ctx.lineJoin = 'bevel';
  // Grow each branch from an existing split. A bright bevel catches the light below it.
  for (const [i, path] of cracks.entries()) {
    const extent = Math.min(path.length - 1, progress * 8 - i * .63);
    if (extent <= 0) continue;
    ctx.beginPath();
    ctx.moveTo(path[0][0], path[0][1]);
    for (let j = 0; j < extent; j++) {
      const [x, y] = path[j], [u, v] = path[j + 1];
      const fraction = Math.min(1, extent - j);
      ctx.lineTo(x + (u - x) * fraction, y + (v - y) * fraction);
    }
    ctx.lineWidth = (i < 3 ? 2 : 1) + 2 * progress;
    ctx.strokeStyle = '#fffce2ab';
    ctx.translate(0, 1.5);
    ctx.stroke();
    ctx.translate(0, -1.5);
    ctx.strokeStyle = '#0a0c13ed';
    ctx.stroke();
  }
  ctx.restore();
}

// Sample the entire blast once, before removing any voxels. Launch chips
// from each affected cell, using its own patch of the original terrain.
export function fragments(terrain: HTMLCanvasElement, target: Target, cluster: Target[], scale: number) {
  const { x, y } = target;
  const water = target.id.startsWith('sky/') && y >= horizon;
  const texture = document.createElement('canvas');
  texture.width = texture.height = radius * 2;
  const sampler = texture.getContext('2d')!;
  sampler.drawImage(terrain, radius - x, radius - y);
  const ground = Math.min(105, (terrain.height - y) * scale - tile);
  const sources = cluster.length ? cluster : [target];
  const pieces = [];
  for (let i = 0; i < 28; i++) {
    const cell = sources[i % sources.length];
    const dx = cell.x - x + Math.random() * 16 - 8;
    const dy = cell.y - y + Math.random() * 16 - 8;
    const startY = dy * scale;
    const floor = water ? startY : Math.max(startY, ground - Math.random() * 36);
    const vy = startY * 1.3 - 205 - Math.random() * (water ? 275 : 225);
    const impact = Math.sqrt(vy * vy + 2 * gravity * (floor - startY));
    pieces.push({
      x: dx * scale, y: startY, floor, vy, water,
      u: radius + dx - tile / 2, v: radius + dy - tile / 2,
      vx: dx * 2 + (Math.random() - .5) * 205,
      landing: (impact - vy) / gravity,
      rebound: water ? 0 : impact * (.22 + Math.random() * .12),
      pitch: Math.random() * 14 - 7, yaw: Math.random() * 16 - 8,
      delay: Math.hypot(dx, dy) * .0016, size: (water ? 6 : 10) + Math.random() * 8,
    });
  }
  return { texture, pieces };
}

type Burst = ReturnType<typeof fragments>;
type Piece = Burst['pieces'][number];

// Project the three visible faces of a turning cube onto the canvas. The z
// component chooses the visible side of each pair of opposing faces.
function cube(ctx: Brush, texture: HTMLCanvasElement, p: Piece, t: number) {
  const cy = Math.cos(p.yaw * t), sy = Math.sin(p.yaw * t);
  const cp = Math.cos(p.pitch * t), sp = Math.sin(p.pitch * t);
  const axes: Axis[] = [[cy, sy * sp, sy * cp], [0, cp, -sp], [-sy, cy * sp, cy * cp]];
  for (let i = 0; i < 3; i++) {
    const [nx, ny, nz] = axes[i];
    if (Math.abs(nz) < .025) continue;
    const sign = Math.sign(nz);
    const u = axes[(i + 1) % 3], v = axes[(i + 2) % 3];
    ctx.save();
    ctx.transform(u[0], u[1], v[0], v[1], sign * nx / 2, sign * ny / 2);
    ctx.drawImage(texture, p.u, p.v, tile, tile, -.5, -.5, 1, 1);
    const light = sign * (.4 * nz - .4 * nx - .78 * ny);
    ctx.fillStyle = light > .4 ? 'white' : '#080c17';
    ctx.globalAlpha *= Math.abs(light - .4) * .57;
    ctx.fillRect(-.5, -.5, 1, 1);
    ctx.restore();
  }
}

function debris(ctx: Brush, texture: HTMLCanvasElement, p: Piece, t: number) {
  const landed = Math.max(0, t - p.landing);
  const bounce = Math.min(landed, 2 * p.rebound / gravity);
  const motion = Math.min(t, p.landing) + bounce * .48;
  const x = p.x + p.vx * motion;
  const y = landed ? p.floor - p.rebound * bounce + gravity * bounce ** 2 / 2
    : p.y + p.vy * t + gravity * t ** 2 / 2;
  const size = p.size * Math.min(1, 1.15 - t * .56);
  ctx.save();
  ctx.globalAlpha = Math.max(0, 1 - landed * 3);
  if (p.water && landed) {
    // A pair of short ripples instead of a solid bounce.
    ctx.fillStyle = '#d5f6ffa1';
    const spread = 5 + landed * 56;
    ctx.fillRect(x - spread, y, 7, 2);
    ctx.fillRect(x + spread - 7, y, 7, 2);
    ctx.restore();
    return;
  }
  if (!p.water) {
    const shadow = Math.max(0, 1 - (p.floor - y) / 100);
    ctx.fillStyle = `rgb(8 13 22 / ${shadow * .42})`;
    ctx.beginPath();
    ctx.ellipse(x + 1, p.floor + size / 2, size * .84, size * .23, 0, 0, 2 * Math.PI);
    ctx.fill();
  }

  // Smaller chips scatter a little faster and settle before the heavier pieces.
  if (t < .43) {
    const dx = p.x + p.vx * 1.42 * t, dy = p.y + p.vy * .84 * t + gravity * t ** 2 * .6;
    ctx.fillStyle = p.water ? '#e5f8ffcc' : p.pitch > 0 ? '#fffce4ae' : '#16151dab';
    const chip = 5 - 11 * t;
    ctx.fillRect(dx, dy, chip, chip);
  }
  ctx.translate(x, y);
  ctx.scale(size, size);
  cube(ctx, texture, p, motion);
  ctx.restore();
}

export function drawBurst(ctx: Brush, { texture, pieces }: Burst, time: number) {
  for (const p of pieces) {
    const age = time * burstDuration / 1000 - p.delay;
    if (age >= 0 && age < p.landing + .33) debris(ctx, texture, p, age);
  }
}
