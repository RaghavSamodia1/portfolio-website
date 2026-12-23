import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MIN_POWER, flight, grab, powerOf } from './coin.ts';
import { MAX_MINUTES, MIN_MINUTES, PACE, PACE_WORD, amberAt, brightness, clock, phaseOf, rateOf } from './timer.ts';

test('a harder flick goes higher, spins more and lasts longer', () => {
  const soft = flight(0.1);
  const hard = flight(1);
  assert.ok(hard.height > soft.height && hard.turns > soft.turns && hard.up > soft.up);
  assert.equal(hard.turns, 9);
  assert.ok(Number.isInteger(soft.turns));
});

test('a half-hearted flick decides nothing, and pushing down is not a flick', () => {
  assert.ok(powerOf(100) < MIN_POWER);
  assert.equal(powerOf(-900), 0);
  assert.equal(powerOf(99999), 1);
  assert.equal(grab(-500), -30);
  assert.equal(grab(500), 70);
});

test('every talk goes white, amber, red, over, in that order', () => {
  for (let m = MIN_MINUTES; m <= MAX_MINUTES; m++) {
    const total = m * 60;
    const seen: string[] = [];
    for (let s = total; s >= 0; s--) {
      const p = phaseOf(s, total);
      if (seen[seen.length - 1] !== p) seen.push(p);
    }
    assert.deepEqual(seen, ['white', 'amber', 'red', 'over'], `${m} minutes`);
    assert.ok(amberAt(total) > 60 && amberAt(total) < total);
  }
});

test('the clock reads like a clock', () => {
  assert.equal(clock(300), '5:00');
  assert.equal(clock(59.2), '1:00');
  assert.equal(clock(9), '0:09');
  assert.equal(clock(-3), '0:00');
});

test('the screen beats once a second, then every two, then as fast as the dial', () => {
  assert.equal(rateOf('white', 4), 1);
  assert.equal(rateOf('amber', 4), 0.5);
  assert.deepEqual(PACE.map((_, stop) => rateOf('red', stop)), [...PACE]);
  assert.ok(PACE.every((p, i) => i === 0 || p > PACE[i - 1]));
  assert.equal(PACE.length, PACE_WORD.length);
});

test('nothing flashes fast enough to be unsafe', () => {
  for (const phase of ['white', 'amber', 'red', 'over'] as const)
    for (let stop = 0; stop < PACE.length; stop++) assert.ok(rateOf(phase, stop) < 3);
});

test('brightness stays between off and on, and time up is steady', () => {
  for (const phase of ['white', 'amber', 'red', 'over'] as const)
    for (let b = 0; b < 3; b += 0.01) assert.ok(brightness(phase, b) >= 0 && brightness(phase, b) <= 1);
  assert.equal(brightness('white', 2), 1);
  assert.equal(brightness('over', 0.7), 1);
});
