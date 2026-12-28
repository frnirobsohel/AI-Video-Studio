// Deterministic easing, keyframing, and 2-bone IK helpers adapted from artemnovitckii/claude-animation-skills

export const clamp = (v: number, a = 0, b = 1): number => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const inv = (a: number, b: number, v: number): number => clamp((v - a) / Math.max(1e-5, b - a));

export const easeInOut = (t: number): number => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t: number): number => 1 - Math.pow(1 - t, 3);
export const easeIn = (t: number): number => t * t * t;
export const backOut = (t: number): number => {
  const c1 = 1.9;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
export const elastic = (t: number): number =>
  t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -10 * t) * Math.sin(((t * 10 - 0.75) * (2 * Math.PI)) / 3) + 1;

export type KeyframeEntry = [number, number] | [number, number, (t: number) => number];

export function kf(t: number, keys: KeyframeEntry[], defaultFn: (u: number) => number = easeInOut): number {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, v0] = keys[i];
    const [t1, v1, segFn] = keys[i + 1];
    if (t <= t1) {
      const e = (segFn || defaultFn)(inv(t0, t1, t));
      return lerp(v0, v1, e);
    }
  }
  return keys[keys.length - 1][1];
}

export function shake2D(tSec: number, amp: number, freq = 1, seed = 0): [number, number] {
  return [
    amp * (Math.sin(tSec * 13.1 * freq + seed) * 0.6 + Math.sin(tSec * 7.3 * freq + 1.3 + seed) * 0.4),
    amp * (Math.sin(tSec * 11.7 * freq + 2.1 + seed) * 0.6 + Math.sin(tSec * 5.9 * freq + 0.4 + seed) * 0.4),
  ];
}

// 2-bone inverse kinematics returning [shoulderDeg, elbowDeg] matching Character2DRig
export function solveArmIKDeg(
  side: -1 | 1,
  sx: number,
  sy: number,
  tx: number,
  ty: number,
  l1 = 34,
  l2 = 32,
  bend: -1 | 1 = 1
): [number, number] {
  const vx = tx - sx;
  const vy = ty - sy;
  let d = Math.hypot(vx, vy);
  const maxD = (l1 + l2) * 0.999;
  if (d > maxD) d = maxD;
  d = Math.max(d, Math.abs(l1 - l2) + 0.01);
  const at = Math.atan2(-vx, vy);
  const al = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  const be = Math.acos(clamp((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2), -1, 1));
  const a1 = at - side * bend * al;
  const a2 = side * bend * (Math.PI - be);
  return [(a1 * 180) / Math.PI, (a2 * 180) / Math.PI];
}
