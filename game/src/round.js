// One round of SPLICE: the chain so far, the word being typed, the score, the fuse and the
// last piece of feedback. The UI reads `state`; input and the clock call the actions.
import { START_WORDS } from './words.js';
import { HINT_COST, ROUND_SECONDS, judgeWord } from './rules.js';
import { pick } from './random.js';

export const MAX_TYPED = 12;

export function createRound({ dictionary, random, startWord, duration = ROUND_SECONDS }) {
  const first = startWord ?? pick(random, START_WORDS);
  const state = {
    chain: [{ word: first, overlap: 0, points: 0, mult: 0, kind: 'start' }],
    used: new Set([first]),
    typed: '',
    score: 0,
    duration,
    timeLeft: duration,
    feedback: { kind: 'info', text: `Your chain starts with ${first.toUpperCase()}. Type a word that begins with its end.` },
    hint: null,
    refused: null,
    pulse: 0,
    stats: { hints: 0, misses: 0, cuts: 0, bestOverlap: null, bestWord: null },
    over: false,
  };

  const last = () => state.chain[state.chain.length - 1].word;

  function say(kind, text) {
    state.feedback = { kind, text };
    state.pulse += 1;
  }

  function type(letter) {
    if (state.over) return;
    // A refused word stays on screen in red until the next letter starts a fresh word.
    if (state.refused) {
      state.typed = '';
      state.refused = null;
    }
    if (state.typed.length >= MAX_TYPED) return;
    state.typed += letter.toLowerCase();
  }

  function erase() {
    if (state.over) return;
    state.refused = null;
    state.typed = state.typed.slice(0, -1);
  }

  function submit() {
    if (state.over) return;
    const word = state.typed;
    if (word.length === 0) {
      say('info', `Type a word that begins with the end of ${last().toUpperCase()}.`);
      return;
    }
    const previous = last();
    const verdict = judgeWord(word, previous, state.used, dictionary);
    if (!verdict.ok) {
      state.stats.misses += 1;
      state.refused = verdict.tag;
      say('bad', verdict.reason);
      return;
    }
    const entry = { word, overlap: verdict.overlap, points: verdict.points, mult: verdict.mult, kind: 'word' };
    state.chain.push(entry);
    state.used.add(word);
    state.score += verdict.points;
    state.timeLeft += verdict.bonus;
    state.typed = '';
    state.hint = null;
    const stats = state.stats;
    if (stats.bestOverlap === null || verdict.overlap > stats.bestOverlap.overlap) stats.bestOverlap = { from: previous, word, overlap: verdict.overlap };
    if (stats.bestWord === null || verdict.points > stats.bestWord.points) stats.bestWord = { word, points: verdict.points };
    const shared = word.slice(0, verdict.overlap).toUpperCase();
    const time = verdict.bonus > 0 ? `  +${verdict.bonus}s` : '';
    say(`good m${Math.min(verdict.overlap, 4)}`, `${verdict.label}! ${shared} shared · ${word.length} letters ×${verdict.mult} = +${verdict.points}${time}`);
  }

  /** Show how a good next word starts, or cut to a fresh word when nothing follows. Costs time either way. */
  function hint() {
    if (state.over) return;
    state.timeLeft = Math.max(0, state.timeLeft - HINT_COST);
    state.stats.hints += 1;
    const options = dictionary.continuations(last(), state.used);
    if (options.length === 0) {
      const fresh = START_WORDS.filter((w) => !state.used.has(w));
      const word = fresh.length > 0 ? pick(random, fresh) : pick(random, START_WORDS);
      state.chain.push({ word, overlap: 0, points: 0, mult: 0, kind: 'cut' });
      state.used.add(word);
      state.stats.cuts += 1;
      state.typed = '';
      state.hint = null;
      say('info', `Dead end, so the chain is cut: carry on from ${word.toUpperCase()}.  −${HINT_COST}s`);
      return;
    }
    const top = options.filter((o) => o.overlap === options[0].overlap);
    const choice = top[state.stats.hints % top.length];
    const shown = choice.word.slice(0, choice.overlap + 1).toUpperCase();
    state.hint = { prefix: shown, length: choice.word.length };
    say('hint', `Hint: ${shown}${'_'.repeat(choice.word.length - shown.length)} (${choice.word.length} letters, ${choice.overlap} shared)  −${HINT_COST}s`);
  }

  function tick(seconds) {
    if (state.over) return;
    state.timeLeft = Math.max(0, state.timeLeft - seconds);
    if (state.timeLeft === 0) state.over = true;
  }

  function finish() {
    state.over = true;
  }

  return { state, last, type, erase, submit, hint, tick, finish };
}
