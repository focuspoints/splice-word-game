// The splice rules, pure functions with no DOM: how much a new word overlaps the end of the
// chain, what that overlap is worth, and why a word is refused.

export const MIN_LETTERS = 3;
export const ROUND_SECONDS = 90;
export const HINT_COST = 5;

/** Multiplier and bonus seconds by overlap length; 4 or more letters all use the last row. */
export const OVERLAP_TABLE = [
  null,
  { mult: 1, bonus: 0, label: 'Touch' },
  { mult: 2, bonus: 2, label: 'Splice' },
  { mult: 3, bonus: 4, label: 'Fuse' },
  { mult: 5, bonus: 6, label: 'Weld' },
];

export function overlapInfo(length) {
  return OVERLAP_TABLE[Math.min(Math.max(length, 1), OVERLAP_TABLE.length - 1)];
}

/**
 * The longest run of letters that ends `previous` and starts `next`, leaving each word at least
 * one letter of its own (so BAKE -> BAKER is a stretch, not a splice). 0 when they do not overlap.
 */
export function overlapLength(previous, next) {
  const most = Math.min(previous.length - 1, next.length - 1);
  for (let k = most; k >= 1; k -= 1) {
    if (previous.endsWith(next.slice(0, k))) return k;
  }
  return 0;
}

/**
 * Where a word still being typed sits against the end of `previous`: `overlap` is how many typed
 * letters are shared, `align` how long a tail of `previous` they line up under (longer than
 * `overlap` while the player is still part-way through a long overlap, e.g. R under STA|RE).
 */
export function previewOverlap(previous, partial) {
  for (let k = Math.min(previous.length - 1, partial.length); k >= 1; k -= 1) {
    if (previous.endsWith(partial.slice(0, k))) return { overlap: k, align: k };
  }
  for (let k = partial.length + 1; k <= previous.length - 1; k += 1) {
    if (partial.length > 0 && previous.slice(-k).startsWith(partial)) return { overlap: partial.length, align: k };
  }
  return { overlap: 0, align: 0 };
}

/** Points for a spliced word: every letter in it, times the overlap multiplier. */
export function scoreWord(word, overlap) {
  return word.length * overlapInfo(overlap).mult;
}

/**
 * Check `word` against the chain's last word. Returns { ok: true, overlap, points, bonus } or
 * { ok: false, reason } with a short sentence for the player.
 */
export function judgeWord(word, previous, used, dictionary) {
  const shown = word.toUpperCase();
  if (word.length < MIN_LETTERS) return { ok: false, tag: 'too short', reason: `Words need ${MIN_LETTERS}+ letters.` };
  if (used.has(word)) return { ok: false, tag: 'used', reason: `${shown} is already in your chain.` };
  if (!dictionary.has(word)) return { ok: false, tag: 'not in list', reason: `${shown} is not in the SPLICE word list.` };
  if (previous.endsWith(word)) return { ok: false, tag: 'no new letters', reason: `${shown} hides inside ${previous.toUpperCase()}: add new letters.` };
  if (word.startsWith(previous)) {
    return { ok: false, tag: 'stretch', reason: `${shown} only stretches ${previous.toUpperCase()}: share its end, not the whole word.` };
  }
  const overlap = overlapLength(previous, word);
  if (overlap === 0) {
    return { ok: false, tag: 'no overlap', reason: `${shown} must begin with the end of ${previous.toUpperCase()} (…${previous.slice(-1).toUpperCase()}).` };
  }
  const info = overlapInfo(overlap);
  return { ok: true, overlap, points: scoreWord(word, overlap), bonus: info.bonus, label: info.label, mult: info.mult };
}
