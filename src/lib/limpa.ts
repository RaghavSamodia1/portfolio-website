// The meld rule from Limpa's Breakfast, for hands without wildcards:
// a run in one suit (ace high or low, no wrapping round) or a set of one rank.

export type Suit = 'S' | 'H' | 'D' | 'C';
export type Card = { id: string; r: number; s: Suit }; // r: 1 = ace … 13 = king
export type Meld = { kind: 'run' | 'set'; cards: Card[] };

export const SUITS: Suit[] = ['S', 'H', 'D', 'C'];
export const SUIT_WORD: Record<Suit, string> = { S: 'spades', H: 'hearts', D: 'diamonds', C: 'clubs' };
const RANK_WORD = ['', 'ace', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'jack', 'queen', 'king'];
const RANK_TEXT = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

export const rankText = (r: number): string => RANK_TEXT[r];
export const cardWord = (c: Card): string => `${RANK_WORD[c.r]} of ${SUIT_WORD[c.s]}`;
export const isRed = (c: Card): boolean => c.s === 'H' || c.s === 'D';
export const card = (r: number, s: Suit): Card => ({ id: `${s}${r}`, r, s });

/** The meld these cards make, highest card first, or null. */
export function meldOf(cards: Card[]): Meld | null {
  if (cards.length < 3) return null;
  if (new Set(cards.map((c) => c.r)).size === 1) return { kind: 'set', cards: [...cards] };
  if (new Set(cards.map((c) => c.s)).size > 1) return null;
  for (const aceHigh of [true, false]) {
    const rank = (c: Card) => (c.r === 1 && aceHigh ? 14 : c.r);
    const run = [...cards].sort((a, b) => rank(b) - rank(a));
    if (run.every((c, i) => i === 0 || rank(run[i - 1]) - rank(c) === 1)) return { kind: 'run', cards: run };
  }
  return null;
}

/** Every three-card meld in a hand. */
export function meldsIn(hand: Card[]): Meld[] {
  const out: Meld[] = [];
  for (let a = 0; a < hand.length; a++)
    for (let b = a + 1; b < hand.length; b++)
      for (let c = b + 1; c < hand.length; c++) {
        const m = meldOf([hand[a], hand[b], hand[c]]);
        if (m) out.push(m);
      }
  return out;
}

const PLURAL = ['', 'aces', '2s', '3s', '4s', '5s', '6s', '7s', '8s', '9s', '10s', 'jacks', 'queens', 'kings'];

/** "Three queens" or "8, 9, 10 of spades". */
export function meldWords(m: Meld): string {
  if (m.kind === 'set') return `Three ${PLURAL[m.cards[0].r]}`;
  const low = [...m.cards].reverse();
  return `${low.map((c) => RANK_WORD[c.r]).join(', ')} of ${SUIT_WORD[low[0].s]}`;
}

function shuffled<T>(items: T[], random: () => number): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const pick = <T,>(items: T[], random: () => number): T => items[Math.floor(random() * items.length)];

/** Seven cards: one run, one set and one card left to throw. No 2s, because in the game they are wild. */
export function deal(random: () => number = Math.random): Card[] {
  for (;;) {
    const suit = pick(SUITS, random);
    const low = 3 + Math.floor(random() * 9); // 3-4-5 up to J-Q-K
    const run = [low, low + 1, low + 2].map((r) => card(r, suit));
    const rank = pick([1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], random);
    const set = shuffled(SUITS, random).slice(0, 3).map((s) => card(rank, s));
    const odd = card(pick([1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], random), pick(SUITS, random));
    const hand = [...run, ...set, odd];
    if (new Set(hand.map((c) => c.id)).size < 7) continue;
    // exactly the two melds that were planned, so the hand can always be finished
    if (meldsIn(hand).length !== 2) continue;
    const mixed = shuffled(hand, random);
    // three in a row already next to each other would give it away
    if (mixed.some((_, i) => i < 5 && meldOf(mixed.slice(i, i + 3)))) continue;
    return mixed;
  }
}

/** The hand the page opens with, the same for everyone. */
export const FIRST_HAND: Card[] = [
  card(9, 'S'), card(12, 'H'), card(4, 'D'), card(8, 'S'), card(12, 'C'), card(10, 'S'), card(12, 'D'),
];
