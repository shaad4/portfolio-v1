type Brush = CanvasRenderingContext2D;
type Axis = [number, number, number];

const tile = 16;
const radius = 48;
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

export function drawCracks(ctx: Brush, progress: number) {
  ctx.clearRect(-240, -288, 480, 480);
  ctx.save();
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

// Keep the actual roof tiles, leaves and reflections on the faces of the debris.
// The two-pixel sample scale gives each face a sharp texture on high-DPI screens.
function capture(scene: HTMLElement, x: number, y: number, scale: number) {
  const patch = document.createElement('canvas');
  patch.width = patch.height = radius * 4;
  const ctx = patch.getContext('2d')!;
  ctx.fillStyle = '#627672';
  ctx.fillRect(0, 0, patch.width, patch.height);
  ctx.scale(2, 2);
  const night = scene.querySelector<HTMLImageElement>('[data-terrain=night]');
  const terrain = night && Number(getComputedStyle(night).opacity) >= .5
    ? night : scene.querySelector<HTMLImageElement>('[data-terrain=day]');
  for (const image of [terrain, scene.querySelector<HTMLImageElement>('img:not([data-terrain])')]) {
    if (!image?.naturalWidth) continue;
    const box = image.getBoundingClientRect();
    ctx.drawImage(image, radius + (box.left - x) / scale, radius + (box.top - y) / scale,
      box.width / scale, box.height / scale);
  }
  return patch;
}

export function fragments(layer: HTMLCanvasElement, x: number, y: number, scale: number) {
  const scene = layer.closest('button')!.parentElement!;
  const texture = capture(scene, x, y, scale);
  const ground = Math.min(105, (scene.getBoundingClientRect().bottom - y) / scale - tile);
  const pieces = [];
  const broken = new Set<number>();
  for (let i = 0; i < 25; i++) {
    const col = i % 5 - 2, row = Math.floor(i / 5) - 2;
    const distance = Math.hypot(col, row);
    if (distance > 2.6 || (distance > 2 && Math.random() < .18)) continue;
    const floor = Math.max(30, ground - Math.random() * 36);
    const vy = row * 36 - 220 - Math.random() * 205;
    const impact = Math.sqrt(vy * vy + 2 * gravity * (floor - row * tile));
    broken.add(i);
    pieces.push({
      x: col * tile, y: row * tile, floor, vy,
      // Only the outside cut exposes a vertical wall.
      top: !broken.has(i - 5), left: col === -2 || !broken.has(i - 1),
      vx: col * 66 + (Math.random() - .5) * 165,
      landing: (impact - vy) / gravity,
      rebound: impact * (.22 + Math.random() * .12),
      pitch: Math.random() * 14 - 7, yaw: Math.random() * 16 - 8,
      delay: distance * .029, size: 9 + Math.random() * 7,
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
    ctx.drawImage(texture, (p.x + radius) * 2 - tile, (p.y + radius) * 2 - tile, 2 * tile, 2 * tile, -.5, -.5, 1, 1);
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
  const shadow = Math.max(0, 1 - (p.floor - y) / 100);
  ctx.fillStyle = `rgb(8 13 22 / ${shadow * .42})`;
  ctx.beginPath();
  ctx.ellipse(x + 1, p.floor + size / 2, size * .84, size * .23, 0, 0, 2 * Math.PI);
  ctx.fill();

  // Smaller chips scatter a little faster and settle before the heavier pieces.
  if (t < .43) {
    const dx = p.x + p.vx * 1.42 * t, dy = p.y + p.vy * .84 * t + gravity * t ** 2 * .6;
    ctx.fillStyle = p.pitch > 0 ? '#fffce4ae' : '#16151dab';
    const chip = 5 - 11 * t;
    ctx.fillRect(dx, dy, chip, chip);
  }
  ctx.translate(x, y);
  ctx.scale(size, size);
  cube(ctx, texture, p, motion);
  ctx.restore();
}

export function drawBurst(ctx: Brush, { texture, pieces }: Burst, time: number, reduced: boolean) {
  // Inset each exposed tile and rebuild the edges before the centre.
  for (const p of pieces) {
    if (!reduced && time < p.delay) continue;
    const depth = Math.min(1, (1 - time - p.delay * 3) * 4);
    if (depth <= 0) continue;
    const x = p.x - tile / 2, y = p.y - tile / 2;
    ctx.globalAlpha = depth;
    const u = (x + radius) * 2, v = (y + radius) * 2;
    ctx.drawImage(texture, u - 8, v - 12, 2 * tile, 2 * tile, x, y, tile, tile);
    ctx.fillStyle = p.delay < .05 ? '#080e1bc4' : '#11152288';
    ctx.fillRect(x, y, tile, tile);
    if (p.top) {
      ctx.drawImage(texture, u, v, 2 * tile, 6, x, y, tile, 8);
      ctx.fillStyle = '#090b1594';
      ctx.fillRect(x, y, tile, 8);
      ctx.fillRect(x, y + 8, tile, 3);
    }
    if (p.left) {
      ctx.drawImage(texture, u, v, 4, 2 * tile, x, y, 6, tile);
      ctx.fillStyle = '#090b1561';
      ctx.fillRect(x, y, 6, tile);
      ctx.fillRect(x + 6, y, 2, tile);
    }
  }
  ctx.globalAlpha = 1;
  if (reduced) return;
  for (const p of pieces) {
    const age = time * burstDuration / 1000 - p.delay;
    if (age >= 0 && age < p.landing + .33) debris(ctx, texture, p, age);
  }
}
