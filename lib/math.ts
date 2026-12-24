/**
 * Topic 7: Map a value from one range [inMin, inMax] to [outMin, outMax].
 */
export function mapRange(
  v: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  if (inMax === inMin) return outMin;
  return outMin + ((v - inMin) / (inMax - inMin)) * (outMax - outMin);
}

/**
 * Clamped variant of mapRange so outputs stay within [outMin, outMax].
 */
export function mapRangeClamped(
  v: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  const mapped = mapRange(v, inMin, inMax, outMin, outMax);
  const low = Math.min(outMin, outMax);
  const high = Math.max(outMin, outMax);
  return Math.min(high, Math.max(low, mapped));
}

/**
 * Topic 8: Linear interpolation for trailing motion (cursor followers, camera inertia).
 */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}
