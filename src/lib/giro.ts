// The dial and the drawings from GIRO. REPEAT UNTIL HOME · FORWARD · TURN.

/** The sixteen real detents on the TURN block, in order, clockwise. */
export const ANGLES = [0, 15, 20, 30, 36, 40, 45, 60, 72, 90, 108, 120, 135, 144, 150, 180] as const;

export type Point = { x: number; y: number };

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

/** How many FORWARD + TURN pairs until the car is back where it started, facing the same way. */
export function turnsToHome(angle: number): number {
  return angle % 360 === 0 ? Infinity : 360 / gcd(360, angle);
}

const POLYGONS: Record<number, string> = {
  3: 'triangle', 4: 'square', 5: 'pentagon', 6: 'hexagon', 8: 'octagon',
};

/** What the car draws, in plain words. */
export function shapeName(angle: number): string {
  if (angle === 0) return 'never comes home';
  if (angle === 180) return 'there and back';
  const n = turnsToHome(angle);
  if (n * angle > 360) return `${n}-point star`;
  return POLYGONS[n] ?? `${n} sides`;
}

/** The corners the car visits, starting at 0,0 and heading up, one unit per FORWARD. y grows downwards. */
export function corners(angle: number): Point[] {
  const n = turnsToHome(angle);
  if (n === Infinity) return [{ x: 0, y: 0 }, { x: 0, y: -1 }];
  const out: Point[] = [{ x: 0, y: 0 }];
  for (let i = 0; i < n; i++) {
    const heading = (i * angle * Math.PI) / 180;
    const last = out[i];
    out.push({ x: last.x + Math.sin(heading), y: last.y - Math.cos(heading) });
  }
  return out;
}

/** Scale the corners to fill a size × size square, leaving `pad` on every side. */
export function fit(points: Point[], size: number, pad: number): Point[] {
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const k = (size - 2 * pad) / Math.max(x1 - x0, y1 - y0);
  return points.map((p) => ({
    x: size / 2 + (p.x - (x0 + x1) / 2) * k,
    y: size / 2 + (p.y - (y0 + y1) / 2) * k,
  }));
}

/** The drawing for one detent. At 0° the car starts low on the page and drives off the top. */
export function drawing(angle: number, size = 100, pad = 14): Point[] {
  if (angle === 0) return [{ x: size / 2, y: size - pad }, { x: size / 2, y: -size }];
  return fit(corners(angle), size, pad);
}

export const toPath = (points: Point[]): string =>
  points.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join('');

/** The detent nearest a pointer angle, where 0 is straight up and angles run clockwise. */
export function detentAt(degrees: number): number {
  const step = 360 / ANGLES.length;
  return ((Math.round(degrees / step) % ANGLES.length) + ANGLES.length) % ANGLES.length;
}
