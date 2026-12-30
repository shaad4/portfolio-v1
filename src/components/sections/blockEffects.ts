type Brush = CanvasRenderingContext2D;

const tile = 16;
const cracks = [
  [[0,0], [-3,-3], [-5,-3], [-6,-6], [-9,-7]],
  [[0,0], [2,0], [4,2], [8,2], [9,3]],
  [[0,0], [-1,3], [-3,4], [-3,6], [-6,9]],
  [[2,0], [4,-4], [4,-6], [7,-9]],
  [[4,2], [3,4], [6,6], [7,9]],
  [[-1,3], [-6,2], [-9,4]],
];

export function drawCracks(ctx: Brush, progress: number) {
  ctx.clearRect(-240, -288, 480, 480);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#fff';
  ctx.fillStyle = '#17111f36';
  ctx.fillRect(-36, -36, 72, 72);
  ctx.strokeRect(-36, -36, 72, 72);
  ctx.fillStyle = '#271c20ea';
  for (const [i, path] of cracks.entries()) {
    const count = Math.min(path.length - 1, Math.floor(progress * 8 - i * .65));
    for (let step = 0; step < count; step++) {
      const [x, y] = path[step], [endX, endY] = path[step + 1];
      for (let j = 0; j < 4; j++) {
        ctx.fillRect(4 * x + (endX - x) * j, 4 * y + (endY - y) * j, 4, 4);
      }
    }
  }
}

// Sample a small patch of the active panorama once per burst. The rubble
// matches the roof, palm leaves or water underneath the pointer.
export function fragments(layer: HTMLCanvasElement, x: number, y: number, scale: number) {
  const scene = layer.closest('button')!.parentElement!;
  const night = scene.querySelector<HTMLImageElement>('[data-terrain=night]');
  const image = night && Number(getComputedStyle(night).opacity) >= .5
    ? night : scene.querySelector<HTMLImageElement>('[data-terrain=day]');
  const patch = document.createElement('canvas');
  patch.width = patch.height = 9;
  const sampler = patch.getContext('2d')!;
  sampler.fillStyle = '#488c79';
  sampler.fillRect(0, 0, 9, 9);
  if (image?.naturalWidth) {
    const box = image.getBoundingClientRect();
    const unit = tile * scale;
    sampler.drawImage(image, 4.5 + (box.left - x) / unit, 4.5 + (box.top - y) / unit,
      box.width / unit, box.height / unit);
  }
  const colors = sampler.getImageData(0, 0, 9, 9).data;
  const pieces = [];
  for (let i = 0; i < 81; i++) {
    const col = i % 9 - 4, row = Math.floor(i / 9) - 4;
    const distance = Math.hypot(col, row);
    if (distance > 3.4 + Math.random() * .75) continue;
    const [r, g, b] = colors.subarray(i * 4, i * 4 + 3);
    pieces.push({
      x: col * tile, y: row * tile, color: `rgb(${r} ${g} ${b})`,
      size: 6 + Math.random() * 16,
      vx: col * 69 + (Math.random() - .5) * 300,
      vy: row * 58 - 195 - Math.random() * 510,
      spin: (Math.random() - .5) * 11,
      delay: distance * .018,
    });
  }
  return pieces;
}

function cube(ctx: Brush, color: string) {
  ctx.fillStyle = color;
  ctx.fillRect(-.5, -.5, 1, 1);
  ctx.beginPath();
  ctx.moveTo(-.5, -.5);
  ctx.lineTo(-.2, -.8);
  ctx.lineTo(.8, -.8);
  ctx.lineTo(.5, -.5);
  ctx.fill();
  ctx.fillStyle = '#ffffff69';
  ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(.5, -.5);
  ctx.lineTo(.8, -.8);
  ctx.lineTo(.8, .2);
  ctx.lineTo(.5, .5);
  ctx.fill();
  ctx.fillStyle = '#100d2155';
  ctx.fill();
  ctx.fillRect(-.4, .15, .2, .2);
}

export function drawBurst(ctx: Brush, pieces: ReturnType<typeof fragments>, time: number, reduced: boolean) {
  // Let the outside blocks grow back first.
  for (const p of pieces) {
    const fade = Math.min(1, (1 - time - p.delay * 2) * 5);
    if (fade <= 0 || time < p.delay) continue;
    ctx.globalAlpha = fade;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - 8, p.y - 8, tile, tile);
    ctx.fillStyle = p.delay < .046 ? '#0a102ac9' : '#07202d70';
    ctx.fillRect(p.x - 8, p.y - 8, tile, tile);
    ctx.fillStyle = '#0b112d55';
    ctx.fillRect(p.x - 8, p.y - 8, tile, 3);
  }
  ctx.globalAlpha = 1;
  if (reduced) return;

  for (const p of pieces) {
    const t = (time - p.delay) * 1.35;
    if (t < 0 || t >= .95) continue;
    const size = p.size * Math.min(1, (.95 - t) * 3);
    ctx.save();
    ctx.translate(p.x + p.vx * t, p.y + p.vy * t + 880 * t * t);
    ctx.rotate(p.spin * t);
    ctx.scale(size, size);
    cube(ctx, p.color);
    ctx.restore();
  }
}
