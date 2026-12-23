import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FIRST_HAND, card, deal, meldOf, meldWords, meldsIn } from './limpa.ts';

test('a run is one suit in order, ace high or low, never wrapping', () => {
  assert.equal(meldOf([card(9, 'S'), card(8, 'S'), card(10, 'S')])?.kind, 'run');
  assert.equal(meldOf([card(1, 'H'), card(13, 'H'), card(12, 'H')])?.kind, 'run');
  assert.equal(meldOf([card(1, 'H'), card(3, 'H'), card(2, 'H')])?.kind, 'run');
  assert.equal(meldOf([card(13, 'H'), card(1, 'H'), card(2, 'H')]), null);
  assert.equal(meldOf([card(9, 'S'), card(8, 'S'), card(10, 'H')]), null);
  assert.equal(meldOf([card(9, 'S'), card(8, 'S'), card(11, 'S')]), null);
});

test('a set is one rank, and two cards are never a meld', () => {
  assert.equal(meldOf([card(12, 'S'), card(12, 'H'), card(12, 'D')])?.kind, 'set');
  assert.equal(meldOf([card(12, 'S'), card(12, 'H'), card(11, 'D')]), null);
  assert.equal(meldOf([card(12, 'S'), card(12, 'H')]), null);
});

const finishes = (hand: ReturnType<typeof deal>) => {
  assert.equal(new Set(hand.map((c) => c.id)).size, 7);
  assert.ok(!hand.some((c) => c.r === 2), 'a 2 is wild in the game');
  const melds = meldsIn(hand);
  assert.equal(melds.length, 2);
  assert.equal(new Set(melds.flatMap((m) => m.cards.map((c) => c.id))).size, 6, 'the two melds share a card');
};

test('the opening hand can be finished', () => finishes(FIRST_HAND));

test('two thousand random deals can all be finished', () => {
  let seed = 7;
  const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  for (let i = 0; i < 2000; i++) finishes(deal(random));
});

test('melds are said in plain words', () => {
  assert.equal(meldWords(meldOf([card(12, 'S'), card(12, 'H'), card(12, 'D')])!), 'Three queens');
  assert.equal(meldWords(meldOf([card(10, 'S'), card(8, 'S'), card(9, 'S')])!), '8, 9, 10 of spades');
});
