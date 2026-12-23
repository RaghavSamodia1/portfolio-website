// The coin throw from DeadRight's Settle it screen: how hard you flick decides the height, the spin and the time in the air.

/** A flick weaker than this lets the coin fall back into your hand. */
export const MIN_POWER = 0.06;
/** The power behind a tap or the Enter key. */
export const TAP_POWER = 0.55;

/** 0 to 1 from how fast the finger was moving up when it let go, in px per second. */
export const powerOf = (upwardSpeed: number): number => Math.min(1, Math.max(0, upwardSpeed / 2600));

/** How far the coin follows the finger before it is let go. */
export const grab = (dy: number): number => Math.min(70, Math.max(-30, dy * 0.55));

export type Flight = { turns: number; height: number; up: number; down: number };

export function flight(power: number): Flight {
  const up = 380 + power * 220;
  return {
    turns: Math.round(3 + Math.min(6, power * 6)),
    height: 130 + power * 110,
    up,
    down: up * 1.15,
  };
}
