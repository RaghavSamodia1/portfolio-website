// A knob you can turn by dragging round it, by tapping where you want it, or with the arrow keys.

type Options = {
  count: number;
  /** Which stop a pointer at this angle means. 0 is straight up, clockwise. */
  at(degrees: number): number;
  get(): number;
  set(index: number, by: 'pointer' | 'key'): void;
};

export function dial(knob: HTMLElement, o: Options): void {
  const point = (e: PointerEvent) => {
    const box = knob.getBoundingClientRect();
    const dx = e.clientX - (box.left + box.width / 2);
    const dy = e.clientY - (box.top + box.height / 2);
    if (Math.hypot(dx, dy) < box.width * 0.08) return; // the very middle points nowhere
    const next = o.at((Math.atan2(dx, -dy) * 180) / Math.PI);
    if (next !== o.get()) {
      o.set(next, 'pointer');
      navigator.vibrate?.(6);
    }
  };

  keepTouch(knob);
  knob.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    knob.setPointerCapture(e.pointerId);
    point(e);
  });
  knob.addEventListener('pointermove', (e) => {
    if (knob.hasPointerCapture(e.pointerId)) point(e);
  });

  knob.addEventListener('keydown', (e) => {
    const step: Record<string, number> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 4, PageDown: -4 };
    let next = o.get();
    if (e.key in step) next += step[e.key];
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = o.count - 1;
    else return;
    e.preventDefault();
    next = Math.min(o.count - 1, Math.max(0, next));
    if (next !== o.get()) o.set(next, 'key');
  });
}

/** A quick drag on a touch screen can make the browser swallow the next tap, wherever it lands. This stops that. */
export function keepTouch(el: HTMLElement): void {
  el.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
}

export const calm = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;
