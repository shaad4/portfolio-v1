import { backdrop, colors, height, horizon, noise, silhouette, unit, type Block, type Material, type Target } from './backwaterWorld';

type Brush = CanvasRenderingContext2D;

function sky(ctx: Brush, width: number, night: boolean) {
  const light = ctx.createLinearGradient(0, 0, 0, horizon);
  light.addColorStop(0, night ? '#222d5200' : '#a5d3ed00');
  light.addColorStop(.58, night ? '#293962' : '#cae5f3');
  light.addColorStop(1, night ? '#59678d' : '#fff4dc');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, width, horizon);

  const center = Math.round(width / 2);
  if (night) {
    ctx.fillStyle = '#f5f6f5b0';
    for (let i = 0; i < width / 25; i++) {
      const size = i % 4 === 0 ? 4 : 2;
      ctx.fillRect(Math.floor(width * noise(i, 1)), Math.floor(54 + noise(i, 2) * 212), size, size);
    }
  }
  ctx.fillStyle = night ? '#e3ecff' : '#fff8d6';
  ctx.shadowColor = night ? '#c2d6ffbb' : '#ffbd5c';
  ctx.shadowBlur = 50;
  ctx.fillRect(center - 31, 176, 62, 62);
  ctx.shadowBlur = 0;

  // A few long, square-ended clouds and receding layers of the Western Ghats.
  for (const [pos, y, size] of [[.32, 140, 1], [.69, 170, .72], [.58, 94, .52]]) {
    const x = Math.floor(pos * width);
    ctx.fillStyle = night ? '#d6e1ff23' : '#ffffffb5';
    ctx.fillRect(x - 90 * size, y, 176 * size, 14 * size);
    ctx.fillRect(x - 47 * size, y - size * 15, 68 * size, size * 15);
    ctx.fillRect(x + 102 * size, y + 4, 29 * size, 10 * size);
  }
  if (!night) {
    // Two tiny, stepped gulls.
    ctx.fillStyle = '#647b8a';
    for (const [x, y] of [[center - 137, 202], [center - 92, 187]]) {
      ctx.fillRect(x, y, 8, 4);
      ctx.fillRect(x + 8, y + 4, 8, 4);
      ctx.fillRect(x + 16, y, 8, 4);
    }
  }
  const hills = night ? ['#516280', '#3a516c', '#2b4056'] : ['#c1d4d3', '#9bbcb7', '#779e94'];
  hills.forEach((color, i) => {
    ctx.fillStyle = color;
    const step = 17 - i * 3;
    for (let x = 0; x < width; x += step) {
      const offset = x / width - .5;
      const wave = Math.cos(offset * 32 + i * 4) * 20 + Math.sin(offset * 54 + i) * 9;
      const rise = 35 + Math.abs(offset) * 192 + wave + noise(x, i) * 10 - i * 29;
      const h = Math.max(0, Math.round(rise / step) * step);
      ctx.fillRect(x, horizon - h, step, h);
    }
  });

  const lake = ctx.createLinearGradient(0, horizon, 0, height);
  lake.addColorStop(0, night ? '#516384' : '#99cdd2');
  lake.addColorStop(1, night ? '#213651' : '#5498ac');
  ctx.fillStyle = lake;
  ctx.fillRect(0, horizon, width, height - horizon);
  for (let i = 0; i < width / 4; i++) {
    const x = Math.round(noise(i, 3) * width);
    const y = Math.round(horizon + 172 * noise(i, 4));
    ctx.fillStyle = i % 3 ? '#f7fffe32' : '#1f536721';
    ctx.fillRect(x, y, Math.floor(8 + noise(i, 5) * 48), 2 + i % 4);
  }
  for (let i = 0; i < 32; i++) {
    const spread = (noise(i, 10) - .5) * (70 + i * 3);
    ctx.fillStyle = night ? '#c1deff75' : '#ffefba99';
    ctx.fillRect(Math.round(center + spread - 16), horizon + 5 * i, 20 + i % 6 * 6, 3);
  }
}

// Rasterise one original 16×16 texel pattern per material, with three lit
// faces. Integer coordinates keep adjacent blocks seamless at any zoom level.
function sprite(material: Material, night: boolean, shade: number) {
  const canvas = document.createElement('canvas');
  canvas.width = 48;
  canvas.height = 50;
  const ctx = canvas.getContext('2d')!;
  const image = ctx.createImageData(48, 50);
  const pixels = image.data;
  for (let j = 0; j < 50; j++) {
    for (let i = 0; i < 48; i++) {
      const x = i + .5, y = j + .5;
      const far = x < 16 ? (16 - x) * .75 : (x - 16) * .1875;
      const edge = x < 32 ? 12 + x * .1875 : 18 - (x - 32) * .75;
      if (y < far || y >= edge + 32) continue;
      const top = y < edge;
      const u = Math.floor(top ? (y + (x - 16) * .75) * 16 / 30 : x < 32 ? x / 2 : x - 32);
      const v = Math.floor(top ? (y - (x - 16) * .1875) * 16 / 15 : (y - edge) / 2);
      const grassSide = material === 'grass' && !top;
      const kind = grassSide && v > 2 + noise(u, 7) * 3 ? 'earth' : material;
      const glow = night && (kind === 'glass' || kind === 'lantern');
      let color = colors[glow ? 'lantern' : kind];
      const coarse = noise(u >> 1, v >> 1) - .5;
      const fine = noise(u, v) - .5;
      let grain = coarse * .14 + fine * .08;
      if (kind === 'leaves' || kind === 'tips') grain = coarse * .33 + fine * .15;
      if (kind === 'grass' || kind === 'earth') grain = fine * .13 + coarse * .24;
      if (kind === 'plaster' || kind === 'red' || kind === 'slate') grain *= .45;
      if (kind === 'palm' || kind === 'timber' || kind === 'door') grain += noise(u, 1) * .18 - .1;
      if (kind === 'door') {
        color = u >= 11 && u <= 12 && v >= 12 && v <= 13 ? '#ffca68' : colors.timber;
      }
      if (kind === 'roof' || kind === 'ridge' || kind === 'planks') {
        grain += v % 5 === 0 ? -.16 : v % 5 === 1 ? .06 : 0;
      }
      if (kind === 'lantern') {
        if (u < 1 || u > 14 || v < 2 || v > 13) color = colors.slate;
        grain = v % 3 === 0 ? -.02 : .16;
      }
      if (kind === 'glass') {
        if (u < 2 || u > 13 || v < 2 || v > 13 || u === 7 || v === 7) color = colors.timber;
        grain = (u + v) % 11 < 2 ? .12 : 0;
      }
      const light = (glow ? 1.08 : top ? 1 : x < 32 ? .87 : .68) - shade + grain;
      const rgb = parseInt(color.slice(1), 16);
      const pos = 4 * (j * 48 + i);
      const dim = night && !glow;
      pixels[pos] = (rgb >> 16) * light * (dim ? .39 : 1);
      pixels[pos + 1] = (rgb >> 8 & 255) * light * (dim ? .49 : 1);
      pixels[pos + 2] = (rgb & 255) * light * (dim ? .7 : 1) + (dim ? 19 : 0);
      pixels[pos + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

function plant(ctx: Brush, block: Block, night: boolean) {
  const { x, y } = block;
  ctx.fillStyle = night ? '#253d42' : '#497442';
  ctx.fillRect(x - 2, y - 19, 4, 19);
  ctx.fillRect(x - 8, y - 11, 6, 4);
  ctx.fillRect(x + 2, y - 8, 5, 4);
  if (block.plant === 'fern') {
    ctx.fillRect(x - 10, y - 16, 4, 6);
    ctx.fillRect(x + 6, y - 14, 4, 6);
  } else {
    ctx.fillStyle = night ? '#bd8269' : '#f88656';
    ctx.fillRect(x - 6, y - 23, 12, 6);
    ctx.fillRect(x - 3, y - 26, 6, 12);
    ctx.fillStyle = '#ffe598';
    ctx.fillRect(x - 2, y - 22, 4, 4);
  }
}

export function painter(ctx: Brush, blocks: Block[], night: boolean) {
  const shadow = new Path2D(silhouette);
  const background = document.createElement('canvas');
  background.width = ctx.canvas.width;
  background.height = height;
  sky(background.getContext('2d')!, background.width, night);
  const sprites = new Map<string, HTMLCanvasElement>();
  function paint(missing: ReadonlyMap<string, Target>) {
    ctx.clearRect(0, 0, background.width, height);
    ctx.drawImage(background, 0, 0);
    for (const gap of missing.values()) {
      if (!gap.id.startsWith('sky/')) continue;
      const x = gap.x - unit / 2, y = gap.y - unit / 2;
      const water = gap.y >= horizon;
      const open = (dx: number, dy: number) => missing.has(backdrop(gap.x + dx, gap.y + dy).id);
      ctx.fillStyle = night ? '#0e193baa' : '#1f4c6f82';
      ctx.fillRect(x, y, unit, unit);
      if (!open(0, -unit)) ctx.fillRect(x, y, unit, 9);
      if (!open(-unit, 0)) ctx.fillRect(x, y, 6, unit);
      ctx.fillStyle = water ? '#c5f4ffad' : '#ffffff70';
      if (!open(0, unit)) ctx.fillRect(x, y + unit - 2, unit, 2);
      if (water) {
        const ripple = Math.floor(noise(x, y) * 12);
        ctx.fillRect(x + 7, y + 11 + ripple, 11, 2);
        ctx.fillRect(x + 21, y + 23 - ripple, 6, 2);
      }
    }
    let beacon: Block | undefined;
    for (const block of blocks) {
      const { id, x, y, shade, material, neighbors } = block;
      if (missing.has(id)) continue;
      if (neighbors.length === 3 && neighbors.every(key => !missing.has(key))) continue;
      const tag = material + shade;
      if (!sprites.has(tag)) sprites.set(tag, sprite(material, night, shade));
      ctx.drawImage(sprites.get(tag)!, x - 24, y - 9);
      if (neighbors.some(key => missing.has(key))) {
        // Freshly exposed faces are in shadow until their neighbour returns.
        ctx.fillStyle = '#1420335e';
        ctx.save();
        ctx.translate(x, y + 16);
        ctx.fill(shadow);
        ctx.restore();
      }
      if (block.plant) plant(ctx, block, night);
      if (night && id === 'e/0/1/8') beacon = block;
      if (night && material === 'glass') {
        const light = ctx.createRadialGradient(x, y + 20, 0, x, y + 20, 62);
        light.addColorStop(0, '#ffbe686b');
        light.addColorStop(1, '#ff9a3100');
        ctx.fillStyle = light;
        ctx.fillRect(x - 62, y - 42, 124, 124);
      }
    }
    if (beacon) {
      const x = beacon.x - 8, y = beacon.y + 14;
      const glow = ctx.createRadialGradient(x, y, 0, x, y, 102);
      glow.addColorStop(0, '#ffe4a38f');
      glow.addColorStop(1, '#ffb84300');
      ctx.fillStyle = glow;
      ctx.fillRect(x - 102, y - 102, 204, 204);
      const length = background.width * .24;
      const beam = ctx.createLinearGradient(x - length, 0, x, 0);
      beam.addColorStop(0, '#fff4c600');
      beam.addColorStop(1, '#ffe2a873');
      ctx.fillStyle = beam;
      for (let d = 0; d < length; d += 16) {
        const step = Math.floor(d / 48) * 4;
        ctx.fillRect(x - d - 16, y - 8, 16, 16 + step * 2);
      }
    }
  }
  return paint;
}
