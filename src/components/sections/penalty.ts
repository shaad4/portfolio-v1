import { clamp, drawKeeper, intercept, type Dive } from './keeper';

type Brush = CanvasRenderingContext2D;
export type Aim = { x: number; y: number };
export type Result = { goal: boolean; speed: number };
type Flight = Aim & { start: number; duration: number; dive: Dive; result: Result };

export const rounds = 5;
const power = (seconds: number) => clamp(seconds / .7);
const ease = (t: number) => t * t * (3 - 2 * t);

// The back of the net recedes behind the posts. A scored shot pulls the
// nearby knots towards the impact and sends a damped ripple across the mesh.
function mesh(ctx: Brush, contact?: Aim, age = 0) {
  function knot(x: number, y: number, start = false) {
    if (contact && age > 0 && age < .55) {
      const dx = contact.x - x, dy = contact.y - y;
      const d = Math.hypot(dx, dy);
      const t = age - d / 480;
      if (t > 0) {
        const pull = .89 * Math.sin(t * 36) * Math.exp(-t * 8 - d / 44);
        x += dx * pull;
        y += (dy - 6) * pull;
      }
    }
    if (start) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(73, 69, 274, 70);
  ctx.clip();
  ctx.beginPath();
  for (let x = 49; x < 368; x += 12) {
    for (let y = 47; y < 162; y += 21) {
      knot(x, y, true);
      knot(x, y + 7);
      knot(x + 6, y + 10.5);
      knot(x + 12, y + 7);
      knot(x + 6, y + 10.5, true);
      knot(x + 6, y + 17.5);
      knot(x, y + 21);
      knot(x + 6, y + 17.5, true);
      knot(x + 12, y + 21);
    }
  }
  ctx.strokeStyle = '#ffffff60';
  ctx.lineWidth = .79;
  ctx.stroke();
  ctx.restore();
}

function drawAim(ctx: Brush, point: Aim, charge: number) {
  ctx.save();
  ctx.translate(point.x, point.y);
  ctx.beginPath();
  ctx.arc(0, 0, 12, 0, 2 * Math.PI);
  ctx.fillStyle = '#122c3666';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#ffffff9d';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 12, -Math.PI / 2, 2 * Math.PI * charge - Math.PI / 2);
  ctx.strokeStyle = '#ffd671';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 2.6, 0, 2 * Math.PI);
  ctx.fillStyle = 'white';
  ctx.fill();
  ctx.restore();
}

// Project the eleven-metre run from the spot to the goal line. The shadow
// always follows the ground plane, even when the shot lifts or curls.
function ballPosition(shot: Flight | undefined, age: number) {
  if (!shot) return { x: 210, y: 217, ground: 242, radius: 25 };
  const { x, y, duration, dive } = shot;
  if (age <= 0) {
    const t = clamp(1 + age / duration);
    const scale = 1 / (1 + 3 * t);
    const depth = 4 * t * scale;
    const radius = 25 * scale;
    const ground = 242 - depth * 86;
    const lift = .5 * 9.81 * duration ** 2 * 42 * depth * (1 - t);
    const curl = (x - 210) * .25 * depth * (1 - t);
    return { x: 210 + (x - 210) * depth + curl, y: ground - radius - (149.75 - y) * depth - lift, ground, radius };
  }
  if (dive.save) {
    const ground = 156 + 70 * age;
    const radius = 6.25 + age * 12;
    const h = 149.75 - y;
    // A parry sends the ball back towards the taker. Solve the first
    // collision with the turf before the smaller second bounce.
    const hit = (68 + Math.sqrt(68 ** 2 + 940 * h)) / 470;
    const t = age - hit;
    const bounce = t < 0 ? h + 68 * age - 235 * age ** 2 : Math.max(0, .41 * (470 * hit - 68) * t - 235 * t ** 2);
    return { x: x + dive.dir * 135 * age, y: ground - radius - bounce, ground, radius };
  }
  const settle = 1 - Math.exp(-age * 16) * Math.cos(age * 22);
  return { x: x + (210 - x) * .125 * settle, y: Math.min(137, y + (106 - y) * .16 * settle + 171 * age ** 2),
    ground: 156 - settle * 12, radius: 6.25 - settle };
}

export function penaltyGame(canvas: HTMLCanvasElement, onResult: (result: Result) => void, onReady: () => void) {
  const ctx = canvas.getContext('2d')!;
  ctx.setTransform(canvas.width / 420, 0, 0, canvas.height / 280, 0, 0);
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const ball = new Image(), spin = new Image();
  let shot: Flight | undefined;
  let target: Aim | undefined;
  let held = 0, frame = 0, attempts = 0, origin = performance.now();
  let scored = false;

  function guard(now: number) {
    const phase = (now - origin) * .00185;
    if (motion.matches) return { x: [210, 141, 258, 166, 284][attempts % rounds], velocity: 0, phase: 0 };
    return { x: 210 + 73 * Math.sin(phase), velocity: 135 * Math.cos(phase), phase };
  }

  function paint(now: number) {
    const { x, phase } = guard(now);
    const age = shot ? (now - shot.start) / 1000 - shot.duration : 0;
    const t = motion.matches ? 0 : age;
    const pos = ballPosition(shot, t);
    const { radius, ground } = pos;
    ctx.clearRect(0, 0, 420, 280);
    mesh(ctx, shot?.result.goal ? pos : undefined, t);
    const push = shot ? ease(clamp(1 + t / (shot.duration - .11))) : 0;
    const fall = ease(clamp(t / .36));
    const recovery = motion.matches ? 0 : ease(clamp((age - .47) / .4));
    const weight = 1 - recovery;
    drawKeeper(ctx, shot?.dive.start ?? x, shot ? 0 : phase * 5, shot?.dive, push * weight, fall);
    if (!shot && attempts === rounds) return;

    ctx.save();
    ctx.globalAlpha = motion.matches ? 1 : weight;
    ctx.save();
    const airborne = ground - pos.y > radius + 4;
    ctx.translate(pos.x - radius * .21, ground);
    ctx.scale(radius * 1.46, radius * .29);
    const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    shadow.addColorStop(0, airborne ? '#09221e61' : '#03170ff5');
    shadow.addColorStop(.48, airborne ? '#09221e39' : '#03170fa1');
    shadow.addColorStop(1, '#03170f00');
    ctx.fillStyle = shadow;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
    if (shot && spin.naturalWidth && !motion.matches) {
      // 24 views of a rotating 3D ball, lit from a fixed direction.
      const turns = (shot.duration + Math.min(t, 0)) * 3.1 + (shot.dive.save ? -2 : .85) * Math.max(t, 0);
      const index = (Math.floor(turns * 24) % 24 + 24) % 24;
      ctx.drawImage(spin, index * 96, 0, 96, 96, pos.x - radius, pos.y - radius, radius * 2, radius * 2);
    } else if (ball.naturalWidth) {
      ctx.drawImage(ball, pos.x - radius, pos.y - radius, radius * 2, radius * 2);
    }
    ctx.restore();
    if (target) drawAim(ctx, target, power((now - held) / 1000));
  }

  function tick(now: number) {
    frame = 0;
    if (shot) {
      const age = (now - shot.start) / 1000 - shot.duration;
      if (!scored && age >= 0) {
        scored = true;
        attempts++;
        onResult(shot.result);
      }
      if (age >= .87) {
        // Resume lateral footwork from the take-off point after the dive.
        origin += now - shot.start;
        shot = undefined;
        if (attempts < rounds) onReady();
      }
    }
    paint(now);
    if (shot || (attempts < rounds && (target || !motion.matches))) wake();
  }
  function wake() {
    if (!frame) frame = requestAnimationFrame(tick);
  }
  ball.onload = wake;
  ball.src = '/favicon.svg';
  if (!motion.matches) spin.src = '/matchball-spin.webp';
  motion.addEventListener('change', wake);
  wake();

  return {
    aim(point: Aim) {
      if (shot || attempts >= rounds) return;
      if (!target) held = performance.now();
      target = point;
      wake();
    },
    cancel() {
      target = undefined;
      wake();
    },
    shoot(point: Aim) {
      if (shot || attempts >= rounds) return false;
      const now = performance.now();
      const speed = 80 + Math.round(36 * (target ? power((now - held) / 1000) : 0));
      target = undefined;
      const duration = 11 / (speed / 3.6);
      const keeper = guard(now);
      const dive = intercept(point.x, point.y, keeper.x, keeper.velocity, duration);
      shot = { ...point, start: now - (motion.matches ? duration * 1000 : 0), duration, dive, result: { goal: !dive.save, speed } };
      scored = false;
      wake();
      return true;
    },
    reset() {
      origin = performance.now();
      shot = undefined;
      target = undefined;
      attempts = 0;
      wake();
    },
    dispose() {
      cancelAnimationFrame(frame);
      ball.onload = null;
      motion.removeEventListener('change', wake);
    },
  };
}
