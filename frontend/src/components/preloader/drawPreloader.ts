/* Timeline and drawing for the Blissful Bangles preloader.
   Everything is a function of time, so no animation library is needed. */

export const EXIT_AT = 4.65;  // seconds, when the fade to the homepage starts
export const FADE = 0.55;     // seconds, length of that fade

const TAU = Math.PI * 2;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => { const x = clamp(v); return x * x * (3 - 2 * x); };
const span = (t: number, from: number, to: number) => clamp((t - from) / (to - from));

export function layout(w: number, h: number) {
  const R = Math.min(w * 0.4, h * 0.28, 200);
  return { cx: w / 2, cy: h * 0.45, R };
}

export function messageAt(t: number) {
  if (t < 3.55) return { text: 'Every bangle carries a story of grace.', opacity: smooth(span(t, 1.7, 2.1)) * (1 - smooth(span(t, 3.25, 3.55))) };
  return { text: 'Bangles for every beautiful you.', opacity: smooth(span(t, 3.65, 4.05)) };
}

/* Fall under gravity, then two small bounces. Returns height above the resting place. */
function heightAt(t: number, start: number, R: number) {
  if (t < 0.75) { const u = t / 0.75; return start * (1 - u * u); }
  if (t < 1.07) return Math.sin(span(t, 0.75, 1.07) * Math.PI) * R * 0.17;
  if (t < 1.25) return Math.sin(span(t, 1.07, 1.25) * Math.PI) * R * 0.05;
  return 0;
}

/* Spin speed rises smoothly from zero, then stays steady. */
const SPIN_FROM = 1.55, SPIN_RAMP = 1.6, TOP_SPEED = 34;
function angleAt(t: number) {
  const u = span(t, SPIN_FROM, SPIN_FROM + SPIN_RAMP);
  return (TOP_SPEED * SPIN_RAMP * u * u * u) / 3 + TOP_SPEED * Math.max(0, t - SPIN_FROM - SPIN_RAMP);
}
const speedAt = (t: number) => TOP_SPEED * span(t, SPIN_FROM, SPIN_FROM + SPIN_RAMP) ** 2;

type Ctx = CanvasRenderingContext2D;

function metalFill(c: Ctx, cx: number, cy: number, R: number, turn: number, stops: string[]) {
  const tilt = -0.8 + Math.sin(turn) * 0.6; // reflections slide as it turns
  const gx = Math.cos(tilt) * R, gy = Math.sin(tilt) * R;
  const fill = c.createLinearGradient(cx - gx, cy - gy, cx + gx, cy + gy);
  stops.forEach((color, i) => fill.addColorStop(i / (stops.length - 1), color));
  return fill;
}

function ring(c: Ctx, x: number, y: number, rx: number, ry: number, width: number, color: string | CanvasGradient) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, TAU);
  c.lineWidth = width;
  c.strokeStyle = color;
  c.stroke();
}

function dot(c: Ctx, x: number, y: number, rx: number, ry: number, color: string) {
  c.beginPath();
  c.ellipse(x, y, Math.max(0.3, rx), ry, 0, 0, TAU);
  c.fillStyle = color;
  c.fill();
}

/* The flower from the logo, set on the bangle. */
function flower(c: Ctx, x: number, y: number, r: number, squash: number) {
  c.save();
  c.translate(x, y);
  c.scale(Math.max(0.15, squash), 1);
  for (const turn of [2.6, -0.5]) { // two leaves
    c.save();
    c.rotate(turn);
    dot(c, r * 1.25, 0, r * 0.75, r * 0.34, '#7d8a45');
    c.restore();
  }
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU - Math.PI / 2;
    dot(c, Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62, r * 0.58, r * 0.58, '#ff8fbd');
  }
  dot(c, 0, 0, r * 0.42, r * 0.42, '#d63a72');
  dot(c, 0, 0, r * 0.2, r * 0.2, '#f2c255');
  c.restore();
}

/* Raspberry bridal bangle: gold edges, pearls, set stones and a flower.
   `angle` turns it on its vertical axis. */
function bangle(c: Ctx, cx: number, cy: number, R: number, angle: number, jewels: boolean) {
  const cos = Math.cos(angle), sin = Math.sin(angle), squash = Math.abs(cos);
  const rx = Math.max(0.5, R * squash);
  const depth = R * 0.11, band = R * 0.11, layers = 5;
  const metal = metalFill(c, cx, cy, R, angle, ['#ff9cc2', '#b21d4f', '#6e0a2c', '#d63a72', '#ff8fbd', '#8a1038']);

  for (let i = 0; i <= layers; i++) {
    const x = cx + (i / layers - 0.5) * depth * sin;
    ring(c, x, cy, rx, R, band, metal);
  }
  const front = cx + depth * 0.5 * sin;
  const gold = metalFill(c, cx, cy, R, angle, ['#fff0bf', '#d4a037', '#f4d47c', '#a8761c']);
  ring(c, front, cy, rx + band * 0.5 * squash, R + band * 0.5, R * 0.022, gold);
  ring(c, front, cy, Math.max(0.3, rx - band * 0.5 * squash), R - band * 0.5, R * 0.022, gold);
  if (!jewels) return;

  const count = 30;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * TAU;
    const x = front + R * Math.cos(a) * cos, y = cy + R * Math.sin(a);
    const w = Math.max(0.25, squash);
    if (i % 2) { // pearl
      dot(c, x, y, R * 0.024 * w, R * 0.024, '#fff6f2');
    } else {     // pink stone in a gold setting
      dot(c, x, y, R * 0.043 * w, R * 0.043, '#e9bb4e');
      dot(c, x, y, R * 0.027 * w, R * 0.027, '#ffb3d1');
      dot(c, x - R * 0.009, y - R * 0.009, R * 0.008 * w, R * 0.008, '#ffffff');
    }
  }
  const at = Math.PI * 1.25;
  flower(c, front + R * Math.cos(at) * cos, cy + R * Math.sin(at), R * 0.11, squash);
}

/* A slim gold bangle with a beaded pattern, part of the set. */
function goldBangle(c: Ctx, cx: number, cy: number, R: number, angle: number) {
  const rx = Math.max(0.5, R * Math.abs(Math.cos(angle)));
  const gold = metalFill(c, cx, cy, R, angle, ['#fff0bf', '#c8901f', '#f6d98a', '#9c6a14', '#efc766']);
  ring(c, cx, cy, rx, R, R * 0.04, gold);
  c.setLineDash([0.1, R * 0.07]);
  c.lineCap = 'round';
  ring(c, cx, cy, rx, R, R * 0.022, '#fff3cc');
  c.setLineDash([]);
  c.lineCap = 'butt';
}

/* Small hearts, as in the logo, drift outwards once the logo is in place. */
function hearts(c: Ctx, cx: number, cy: number, R: number, t: number) {
  const places = [-2.75, -2.2, -0.95, -0.4, 0.35, 0.85, 2.3, 2.8];
  places.forEach((a, i) => {
    const p = span(t, 3.25 + (i % 4) * 0.14, 4.55 + (i % 4) * 0.14);
    if (p <= 0 || p >= 1) return;
    const far = R * (1.08 + 0.12 * smooth(p));
    const s = R * (i % 2 ? 0.045 : 0.062);
    c.save();
    c.translate(cx + Math.cos(a) * far, cy + Math.sin(a) * far - R * 0.08 * p);
    c.globalAlpha = Math.min(1, p * 5, (1 - p) * 3);
    c.beginPath();
    c.moveTo(0, s);
    c.bezierCurveTo(-s * 1.7, -s * 0.2, -s * 0.8, -s * 1.4, 0, -s * 0.5);
    c.bezierCurveTo(s * 0.8, -s * 1.4, s * 1.7, -s * 0.2, 0, s);
    c.fillStyle = i % 2 ? '#ff8fbd' : '#d63a72';
    c.fill();
    c.restore();
  });
}

/* The logo appears in vertical slices that widen from the centre, like an LED fan image settling. */
function logoReveal(c: CanvasRenderingContext2D, logo: HTMLImageElement, cx: number, cy: number, R: number, p: number) {
  const w = R * 2, h = w * (logo.naturalHeight / logo.naturalWidth);
  const x = cx - R, y = cy - h / 2;
  c.save();
  c.beginPath();
  c.arc(cx, cy, R, 0, TAU);
  c.clip();
  if (p >= 1) {
    c.drawImage(logo, x, y, w, h);
    c.restore();
    return;
  }
  const n = 48, pitch = w / n, srcPitch = logo.naturalWidth / n;
  for (let i = 0; i < n; i++) {
    const fromCentre = Math.abs(i + 0.5 - n / 2) / (n / 2);
    const k = smooth(p * 1.6 - fromCentre * 0.6);
    if (k <= 0) continue;
    c.globalAlpha = k;
    c.drawImage(logo, i * srcPitch, 0, srcPitch * k, logo.naturalHeight, x + i * pitch, y, pitch * k + (k > 0.98 ? 0.6 : 0), h);
  }
  c.globalAlpha = 1;
  c.restore();
}

export function drawFrame(c: CanvasRenderingContext2D, w: number, h: number, t: number, logo: HTMLImageElement) {
  const { cx, cy, R } = layout(w, h);
  c.clearRect(0, 0, w, h);
  const lift = heightAt(t, cy + R + 40, R);

  // soft contact shadow: tighter and darker as the bangle gets close to the floor
  const near = 1 - clamp(lift / (R * 3));
  c.save();
  c.translate(cx, cy + R + R * 0.08);
  c.scale(1, 0.09);
  const shadow = c.createRadialGradient(0, 0, 0, 0, 0, R * 0.8);
  shadow.addColorStop(0, `rgba(122,13,49,${0.28 * near})`);
  shadow.addColorStop(1, 'rgba(122,13,49,0)');
  c.fillStyle = shadow;
  c.fillRect(-R, -R, R * 2, R * 2);
  c.restore();

  const reveal = span(t, 2.8, 3.8);
  if (reveal > 0) logoReveal(c, logo, cx, cy, R, reveal);

  hearts(c, cx, cy, R, t);

  const fade = 1 - smooth(span(t, 3.15, 3.95));
  if (fade <= 0) return;
  const speed = speedAt(t), pace = speed / TOP_SPEED;
  const samples = 1 + Math.round(pace * 15); // motion blur and light trail
  const sway = Math.sin(span(t, 1.05, SPIN_FROM) * TAU) * 0.45; // a small turn to show the design
  const angle = angleAt(t) + sway;

  // two gold bangles fall in on either side, then gather into the spin
  const gather = 1 - smooth(span(t, 1.6, 2.5));
  [-1, 1].forEach((side, n) => {
    const late = t - 0.22 * (n + 1);
    if (late < 0) return;
    const drop = heightAt(late, cy + R + 40, R);
    const turn = angle + side * (0.75 * (1 - gather));
    c.globalAlpha = fade * (1 - 0.35 * pace);
    goldBangle(c, cx + side * R * 0.14 * gather, cy - drop, R * 0.98, turn);
  });

  for (let i = samples - 1; i >= 0; i--) {
    const back = (i / samples) * speed * 0.09;
    c.globalAlpha = fade * (i === 0 ? 1 - 0.4 * pace : 0.2 * (1 - i / samples) + 0.03);
    bangle(c, cx, cy - lift, R, angle - back, i % 3 === 0);
  }
  c.globalAlpha = 1;
}
