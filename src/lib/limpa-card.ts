// A card drawn the way Limpa's Breakfast draws it. Used by the page and by the toy, so both match.
import { type Card, type Suit, cardWord, isRed, rankText } from './limpa.ts';

const SHAPES: Record<Suit, string> = {
  S: '<path d="M50 4C38 22 6 38 6 60c0 13 10 23 23 23 8 0 14-4 18-10-1 9-5 17-13 23h32c-8-6-12-14-13-23 4 6 10 10 18 10 13 0 23-10 23-23C94 38 62 22 50 4z"/>',
  H: '<path d="M50 92C22 70 5 53 5 33 5 18 16 8 29 8c10 0 17 5 21 14 4-9 11-14 21-14 13 0 24 10 24 25 0 20-17 37-45 59z"/>',
  D: '<path d="M50 3c12 18 24 33 38 47-14 14-26 29-38 47-12-18-24-33-38-47C26 36 38 21 50 3z"/>',
  C: '<circle cx="50" cy="28" r="20"/><circle cx="27" cy="58" r="20"/><circle cx="73" cy="58" r="20"/><circle cx="50" cy="52" r="12"/><path d="M45 56c0 18-4 31-13 40h36c-9-9-13-22-13-40z"/>',
};
const suit = (s: Suit) => `<svg viewBox="0 0 100 100" aria-hidden="true">${SHAPES[s]}</svg>`;

export function cardHTML(c: Card): string {
  const kind = ['card', isRed(c) && 'red', c.r === 10 && 'ten'].filter(Boolean).join(' ');
  const middle =
    c.r === 1
      ? `<span class="ace">${suit(c.s)}</span>`
      : c.r > 10
        ? `<span class="face"><b>${rankText(c.r)}</b><i>${suit(c.s)}</i></span>`
        : `<span class="big">${suit(c.s)}</span>`;
  return (
    `<button type="button" class="${kind}" data-id="${c.id}" aria-pressed="false" aria-label="${cardWord(c)}">` +
    `<span class="rank">${rankText(c.r)}</span><span class="pip">${suit(c.s)}</span>${middle}</button>`
  );
}
