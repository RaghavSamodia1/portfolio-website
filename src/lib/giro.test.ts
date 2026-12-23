import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ANGLES, corners, detentAt, drawing, shapeName, turnsToHome } from './giro.ts';

test('the dial has sixteen detents and no angle that would draw a seven-sided shape', () => {
  assert.equal(ANGLES.length, 16);
  assert.ok(!ANGLES.some((a) => turnsToHome(a) === 7));
});

test('every angle but 0 brings the car home, facing the way it started', () => {
  for (const a of ANGLES.filter((x) => x > 0)) {
    const path = corners(a);
    const end = path[path.length - 1];
    assert.ok(Math.hypot(end.x, end.y) < 1e-9, `${a}° misses home`);
    assert.equal((turnsToHome(a) * a) % 360, 0, `${a}° ends facing the wrong way`);
  }
  assert.equal(turnsToHome(0), Infinity);
});

test('the car is never home early', () => {
  for (const a of ANGLES.filter((x) => x > 0)) {
    const path = corners(a);
    for (let i = 1; i < path.length - 1; i++) assert.ok(Math.hypot(path[i].x, path[i].y) > 1e-6, `${a}° is home after ${i}`);
  }
});

test('shapes are named the way a child would name them', () => {
  assert.equal(shapeName(90), 'square');
  assert.equal(shapeName(72), 'pentagon');
  assert.equal(shapeName(120), 'triangle');
  assert.equal(shapeName(144), '5-point star');
  assert.equal(shapeName(108), '10-point star');
  assert.equal(shapeName(135), '8-point star');
  assert.equal(shapeName(150), '12-point star');
  assert.equal(shapeName(15), '24 sides');
  assert.equal(shapeName(180), 'there and back');
  assert.equal(shapeName(0), 'never comes home');
});

test('every drawing stays on the paper except the one that never comes home', () => {
  for (const a of ANGLES.filter((x) => x > 0))
    for (const p of drawing(a)) {
      assert.ok(p.x >= 13.99 && p.x <= 86.01, `${a}° x ${p.x}`);
      assert.ok(p.y >= 13.99 && p.y <= 86.01, `${a}° y ${p.y}`);
    }
  assert.ok(drawing(0)[1].y < 0);
});

test('a pointer picks the nearest detent all the way round', () => {
  assert.equal(detentAt(0), 0);
  assert.equal(detentAt(22.5 * 8 + 9), 8);
  assert.equal(detentAt(359), 0);
  assert.equal(detentAt(-22.5), 15);
});
