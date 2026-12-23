// The timer's screen, as the project report describes it: a crisp white pulse every second, a soft amber blink
// every two, then a red strobe in the last minute that runs as fast as the dial says.

export type Phase = 'white' | 'amber' | 'red' | 'over';

export const MIN_MINUTES = 2;
export const MAX_MINUTES = 20;
/** Five minutes play back in fifteen seconds. */
export const SPEED = 20;

/** Seconds left at which the screen turns amber for a talk of this length. */
export const amberAt = (total: number): number => Math.max(total * 0.4, 60 + (total - 60) * 0.25);

export function phaseOf(remaining: number, total: number): Phase {
  if (remaining <= 0) return 'over';
  if (remaining <= 60) return 'red';
  if (remaining <= amberAt(total)) return 'amber';
  return 'white';
}

export function clock(seconds: number): string {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** Beats per second of the last minute, for each stop on the dial. Kept under three, the limit for safe flashing. */
export const PACE = [0.8, 1.1, 1.5, 1.9, 2.4] as const;
export const PACE_WORD = ['slow', 'easy', 'steady', 'brisk', 'fast'] as const;

/** Beats per second in this phase. */
export function rateOf(phase: Phase, stop: number): number {
  return { white: 1, amber: 0.5, red: PACE[stop], over: 0 }[phase];
}

/** How bright the screen is, 0 to 1, this many beats into the phase. */
export function brightness(phase: Phase, beats: number): number {
  const into = beats - Math.floor(beats);
  if (phase === 'white') return Math.max(0, 1 - into * 2.2) ** 1.6; // a flash that dies away
  if (phase === 'amber') return 0.5 - 0.5 * Math.cos(into * Math.PI * 2); // a slow swell
  if (phase === 'red') return into < 0.5 ? 1 : 0; // on, off
  return 1;
}
