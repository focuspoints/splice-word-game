// The word list as a lookup: a Set for checking a word and a scan for the words that could
// follow the chain (the hint and the dead-end check both use it).
import { WORD_TEXT } from './words.js';
import { overlapLength } from './rules.js';

export function createDictionary() {
  const words = [];
  for (const block of Object.values(WORD_TEXT)) {
    for (const word of block.split(/\s+/)) if (word) words.push(word);
  }
  const set = new Set(words);

  /** Every unused word that can follow `previous`, biggest overlap first, then longest. */
  function continuations(previous, used) {
    const found = [];
    for (const word of words) {
      if (used.has(word) || previous.endsWith(word)) continue;
      const overlap = overlapLength(previous, word);
      if (overlap > 0) found.push({ word, overlap });
    }
    found.sort((a, b) => b.overlap - a.overlap || b.word.length - a.word.length || (a.word < b.word ? -1 : 1));
    return found;
  }

  return { size: set.size, has: (word) => set.has(word), continuations };
}
