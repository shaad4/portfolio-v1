type Brush = CanvasRenderingContext2D;
type Point = [number, number];

export function clamp(value: number, min = 0, max = 1) {
  return Math.max(min, Math.min(value, max));
}

// Positions use the pitch's 420 × 280 coordinate system. The keeper pushes off
// towards the shot after reacting and has less reach when changing direction.
export function intercept(x: number, y: number, start: number, velocity: number, seconds: number) {
  const dir = x < start ? -1 : 1;
  const reach = 38 + (seconds - .125) * 172 + dir * velocity * .09;
  const distance = Math.hypot(x - start, (y - 108) * .8);
  const hand = start + dir * Math.min(Math.abs(x - start), reach);
  const stretch = clamp((Math.abs(hand - start) - 14) / 61);
  return { start, dir, hand, y, stretch, save: distance <= reach + 5 };
}

export type Dive = ReturnType<typeof intercept>;

function line(ctx: Brush, color: string, width: number, ...points: Point[]) {
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (const point of points.slice(1)) ctx.lineTo(...point);
  ctx.stroke();
}

function oval(ctx: Brush, color: string, x: number, y: number, w: number, h: number) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
  ctx.fill();
}

// Local coordinates are relative to the pelvis, facing the penalty spot.
function arm(ctx: Brush, side: number, target: Point, extension: number) {
  const sx = 10 * side, sy = -21;
  const dx = target[0] - sx, dy = target[1] - sy;
  const distance = Math.max(1, Math.hypot(dx, dy));
  const length = Math.min(29, distance);
  const bend = Math.sqrt(Math.max(0, 14 ** 2 - (length / 2) ** 2)) * side;
  const elbow: Point = [sx + (dx * length / 2 - dy * bend) / distance,
    sy + (dy * length / 2 + dx * bend) / distance];
  const hand: Point = [sx + dx * length / distance, sy + dy * length / distance];
  const sleeve = side > 0 ? '#feb233' : '#df7920';
  line(ctx, '#182638', 7, [sx, sy], elbow, hand);
  line(ctx, sleeve, 6.8, [sx, sy], elbow);
  line(ctx, '#f9b42f', 4.3, elbow, hand);
  ctx.save();
  ctx.translate(...hand);
  ctx.rotate(Math.atan2(hand[1] - elbow[1], hand[0] - elbow[0]) + Math.PI / 2);
  line(ctx, '#253245', 7.4, [0, 3], [0, 1]);
  line(ctx, '#d6e0dd', 8, [0, .5], [0, -3 - extension]);
  line(ctx, 'white', 5, [1, 0], [1, -3 - extension]);
  line(ctx, '#fffef9', 3.3, [-side * 2, 0], [-side * 5, -2]);
  ctx.restore();
}

export function drawKeeper(ctx: Brush, center: number, stride: number, dive?: Dive, push = 0, fall = 0) {
  const stretch = dive?.stretch ?? 0;
  const flex = push * stretch;
  const bob = Math.abs(Math.sin(stride)) * (1 - push);
  const angle = flex * (1.16 + ((dive?.y ?? 108) - 108) / 136 + fall * .38);
  const reach = dive ? Math.abs(dive.hand - dive.start) : 0;
  const x = Math.max(0, reach - 43 * Math.sin(angle) - 7 * flex) * push + 6 * fall * flex;
  const standing = 121 + bob * 3;
  const launch = dive ? clamp(dive.y + (24 + 8 * stretch) * Math.cos(angle), 99, 129) : standing;
  // Keep the leading boot above the turf as the hips rotate down.
  const ground = 153 - (18 - flex * 8) * Math.sin(angle) - (32 + flex * 5) * Math.cos(angle);
  const y = Math.min(ground + bob * 3, standing + push * (launch - standing) + (144 - launch) * fall * flex);
  const dir = dive?.dir ?? 1;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.translate(center, 0);
  ctx.scale(dir, 1);
  oval(ctx, '#0e211f53', x - 4, 155, 26 + flex * 14, 3.8);
  ctx.translate(x, y);
  ctx.rotate(angle);
  for (const side of [-1, 1]) {
    const step = (1 - push) * Math.sin(stride) * side;
    const hip: Point = [side * 5, 0];
    const knee: Point = [side * (13 - flex * 4), 13 - bob * 1.4 + flex * 3];
    const foot: Point = [side * (18 - 8 * flex) - step * 3,
      32 - bob * 3 - Math.max(0, step) * 4 + flex * (side * 4 + 2)];
    line(ctx, '#202b3b', 9, hip, knee, foot);
    line(ctx, '#3f5061', 3.5, hip, knee);
    line(ctx, '#e49a27', 7.3, knee, foot);
    line(ctx, '#ffce54', 2.4, [knee[0] + 2, knee[1] + 3], [foot[0] + 1, foot[1]]);
    line(ctx, '#121b26', 6.5, foot, [foot[0] + side * 7, foot[1] + 1]);
    line(ctx, '#1b2533', 12, hip, [side * 10, 8]);
    const resting: Point = [side * (30 + bob * 2), -15 + bob * 4];
    // Transform the contact point back into the keeper's local frame.
    const rise = (dive?.y ?? 108) - y;
    const toward = reach - x;
    const gloveX = Math.cos(angle) * toward + Math.sin(angle) * rise;
    const gloveY = -Math.sin(angle) * toward + Math.cos(angle) * rise;
    const aim: Point = side === 1 ? [gloveX, gloveY] : [gloveX - 9 - 14 * stretch, gloveY - 6 + 13 * stretch];
    // Carry both arms through the dive after contact.
    aim[0] += (side * 13 - aim[0]) * fall * flex;
    aim[1] += (-45 - aim[1]) * fall * flex;
    arm(ctx, side, [resting[0] + (aim[0] - resting[0]) * push,
      resting[1] + (aim[1] - resting[1]) * push], push);
  }

  // Shirt, piping, neck, hair and the rim light on the sunward shoulder.
  const shirt = ctx.createLinearGradient(-12, 0, 12, 0);
  shirt.addColorStop(0, '#b85e19');
  shirt.addColorStop(.35, '#f79b22');
  shirt.addColorStop(1, '#ffd761');
  ctx.fillStyle = shirt;
  ctx.fill(new Path2D('M-12 -21L-4 -26H4L12 -21L9 -2L10 2H-10L-9 -2Z'));
  line(ctx, '#fff1a8', 1.5, [4, -25], [11, -21]);
  line(ctx, '#26303b', 2, [-1, -15], [1, -17], [1, -10]);
  line(ctx, '#572f23', 7, [0, -29], [0, -25]);
  oval(ctx, '#bd7750', 0, -34, 6.25, 7.6);
  oval(ctx, '#e3a16e', 1.7, -34, 4.4, 6.1);
  ctx.fillStyle = '#221d20';
  ctx.fill(new Path2D('M-6 -32Q-9 -41 -3 -42L0 -44L6 -41L7 -35L4 -38L-4 -37Z'));
  oval(ctx, '#38201e', -2.4, -34, .7, .85);
  oval(ctx, '#38201e', 2.4, -34, .7, .85);
  ctx.restore();
}
