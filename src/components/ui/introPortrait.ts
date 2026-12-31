type Brush = CanvasRenderingContext2D;

export const exitAt = 2750;
export const duration = exitAt + 900;

const clamp = (n: number) => Math.max(0, Math.min(1, n));
function ease(n: number) {
  const t = clamp(n);
  return t < .5 ? 4 * t ** 3 : 1 - 4 * (1 - t) ** 3;
}

function layer(size: number) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  return canvas.getContext('2d')!;
}

// Make the construction drawing and its printed counterpart from the very
// same pixel artwork as the fact button. No separate image request or decode.
function proofs(avatar: SVGSVGElement, side: number, paper: string, ink: string, blue: string) {
  const sketch = layer(side);
  const print = layer(side);
  const pixels = avatar.viewBox.baseVal.width;
  const unit = side / pixels;
  for (const brush of [print, sketch]) brush.scale(unit, unit);
  sketch.strokeStyle = blue;
  sketch.lineWidth = .054;
  print.strokeStyle = ink;
  print.lineWidth = .06;
  for (const path of avatar.querySelectorAll('path[d]:not([data-wave] path)')) {
    const shape = new Path2D(path.getAttribute('d')!);
    const [red, green, blue] = path.getAttribute('fill')!.slice(1).match(/../g)!.map(hex => parseInt(hex, 16));
    const value = Math.round(.3 * red + .6 * green + .1 * blue);
    print.fillStyle = `rgb(${value} ${value} ${value + 3})`;
    print.fill(shape);
    print.stroke(shape);
    sketch.fillStyle = paper;
    sketch.fill(shape);
    sketch.stroke(shape);
  }
  // Fine drafting grid in the first pass, a two-tone halftone in the second.
  sketch.globalCompositeOperation = 'source-atop';
  sketch.globalAlpha = .23;
  for (let i = 0; i <= pixels; i++) {
    sketch.strokeRect(i, 0, 0, pixels);
    sketch.strokeRect(0, i, pixels, 0);
  }
  const tile = layer(16);
  for (const n of [4, 12]) {
    tile.fillStyle = n === 4 ? '#ffffff1c' : '#00000025';
    tile.beginPath();
    tile.arc(n, n, 3, 0, 2 * Math.PI);
    tile.fill();
  }
  print.globalCompositeOperation = 'source-atop';
  print.scale(1 / 32, 1 / 32);
  print.fillStyle = print.createPattern(tile.canvas, 'repeat')!;
  print.fillRect(0, 0, pixels * 32, pixels * 32);
  return { sketch: sketch.canvas, print: print.canvas };
}

const drags = [
  { at: 520, from: [.27, .05], to: [.86, .64] },
  { at: 700, from: [1.03, .62], to: [.46, 1] },
  { at: 860, from: [-.03, 1], to: [.5, .6] },
];

const arrow = 'M0 0 11 9H6.6L9.2 15 6.3 16.2 3.7 10.3 0 14Z';

function selection(ctx: Brush, box: DOMRect, bottom: number, paper: string, blue: string) {
  const { left, top, right, width, height } = box;
  ctx.strokeStyle = blue;
  ctx.fillStyle = paper;
  ctx.lineWidth = 1;
  ctx.strokeRect(left, top, width, height);
  for (const x of [left, right]) {
    for (const y of [top, box.bottom]) {
      ctx.fillRect(x - 3, y - 3, 6, 6);
      ctx.strokeRect(x - 3, y - 3, 6, 6);
    }
  }
  const label = Math.round(width) + ' × ' + Math.round(height);
  const w = ctx.measureText(label).width + 12;
  const x = left + (width - w) / 2;
  const y = box.bottom + 26 > bottom ? box.bottom - 24 : box.bottom + 8;
  ctx.fillStyle = blue;
  ctx.beginPath();
  ctx.roundRect(x, y, w, 16, 3);
  ctx.fill();
  ctx.fillStyle = paper;
  ctx.fillText(label, x + 6, y + 12);
}

// Pull thin strips of the receding edge across the paper like wet ink.
function dissolve(ctx: Brush, print: HTMLCanvasElement, side: number, right: number, t: number) {
  const edge = side * clamp(1 - t * 1.08);
  if (!edge) return;
  const ratio = print.width / side;
  ctx.globalAlpha = 1 - ease((t - .45) / .49);
  ctx.drawImage(print, 0, 0, edge * ratio, print.height, 0, 0, edge, side);
  const length = (right - edge) * clamp(t * 2.2);
  for (let y = 0; y < side; y += 5) {
    const ripple = .78 + .22 * Math.sin(y * .063) + .14 * Math.sin(y * .17);
    const sample = Math.max(0, edge - 5 - 25 * Math.sin(y * .05) ** 2);
    ctx.drawImage(print, sample * ratio, y * ratio, 5 * ratio, 5 * ratio, edge - 1, y, length * ripple, 5);
  }
  ctx.globalCompositeOperation = 'destination-in';
  const fade = ctx.createLinearGradient(edge - 50, 0, edge + Math.max(1, length), 0);
  fade.addColorStop(0, 'black');
  fade.addColorStop(1, 'transparent');
  ctx.globalAlpha = 1;
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, right, side);
}

export function createPortrait(canvas: HTMLCanvasElement, avatar: SVGSVGElement, size: number) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const { clientWidth: width, clientHeight: height } = canvas;
  const dpr = Math.min(devicePixelRatio, 2, Math.sqrt(4_500_000 / (width * height)));
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const style = getComputedStyle(document.body);
  const paper = style.backgroundColor;
  const ink = style.color;
  const blue = style.getPropertyValue('--blue-ink').trim();
  const { sketch, print } = proofs(avatar, Math.ceil(size * dpr), paper, ink, blue);
  const cursor = new Path2D(arrow);
  const left = (width - size) / 2;
  const top = height - size;
  ctx.scale(dpr, dpr);
  ctx.translate(left, top);
  ctx.font = '10px ' + style.fontFamily;
  const starts = [[-left - 24, -top - 24], [size + left + 24, .62 * size], [-left - 24, size + 24]];

  let holding = false;
  return (time: number) => {
    // The garden continues opening while the finished print holds still.
    if (holding && time < exitAt) return;
    holding = time >= 2050;
    ctx.clearRect(-left, -top, width, height);
    ctx.save();
    if (time >= exitAt) {
      dissolve(ctx, print, size, size + left, ease((time - exitAt) / (duration - exitAt)));
      ctx.restore();
      return;
    }

    const finish = ease((time - 1750) / 300);
    if (finish < 1) {
      ctx.drawImage(sketch, 0, 0, size, size);
      const y = size * (1 - 1.25 * ease(time / 620));
      const wipe = ctx.createLinearGradient(0, y, 0, y + size * .25);
      wipe.addColorStop(0, 'transparent');
      wipe.addColorStop(1, 'black');
      ctx.globalCompositeOperation = 'destination-in';
      ctx.fillStyle = wipe;
      ctx.fillRect(0, 0, size, size);
      ctx.globalCompositeOperation = 'source-over';

      const cutouts = new Path2D();
      const cursors = drags.flatMap(({ at, from, to }, i) => {
        if (time < at) return [];
        const [sx, sy] = starts[i];
        const [x, y] = from.map(n => n * size);
        const dx = to[0] * size - x, dy = to[1] * size - y;
        const approach = clamp(1 - (time - at) / 320) ** 3;
        const drag = ease((time - at - 320) / 460);
        const box = new DOMRect(x, y, dx * drag, dy * drag);
        cutouts.rect(box.left, box.top, Math.abs(box.width), Math.abs(box.height));
        return [{
          x: x + (sx - x) * approach + box.width + Math.sign(dx) * finish * 10,
          y: y + (sy - y) * approach + box.height + Math.sin(approach * Math.PI) * 24 + Math.sign(dy) * finish * 10,
          box: new DOMRect(box.left, box.top, Math.abs(box.width), Math.abs(box.height)),
        }];
      });
      ctx.save();
      ctx.clip(cutouts);
      ctx.drawImage(print, 0, 0, size, size);
      ctx.restore();
      ctx.globalAlpha = 1 - finish;
      for (const { box } of cursors) if (box.width > 1) selection(ctx, box, size, paper, blue);
      for (const { x, y } of cursors) {
        ctx.save();
        ctx.translate(x, y);
        ctx.fillStyle = ink;
        ctx.strokeStyle = paper;
        ctx.lineJoin = 'round';
        ctx.lineWidth = 2;
        ctx.stroke(cursor);
        ctx.fill(cursor);
        ctx.restore();
      }
    }
    ctx.globalAlpha = finish;
    ctx.drawImage(print, 0, 0, size, size);
    ctx.restore();
  };
}
