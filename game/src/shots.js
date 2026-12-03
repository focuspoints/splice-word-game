// The screenshot scenes behind ?shot=start|play|miss|end. Each plays the real round forward with
// scripted keystrokes (no mock-ups): the same words always give the same screen.
import { createRound } from './round.js';

const PLAY_WORDS = ['react', 'actor', 'orbit', 'item', 'temple'];
const END_WORDS = ['react', 'actor', 'torch', 'chart', 'artist', 'stone', 'needle', 'leather', 'erase', 'seven', 'tenor', 'enamel', 'elder', 'error', 'orbit', 'item', 'temple'];

function typeWord(round, word) {
  for (const ch of word) round.type(ch);
}

/** Type and splice each word; a refused word is erased again, as a player would. */
function play(round, words) {
  for (const word of words) {
    typeWord(round, word);
    round.submit();
    while (round.state.typed.length > 0) round.erase();
  }
}

/**
 * Stage the named scene and return { screen, round, best, newBest }. Times are set by hand, as
 * a player would see them that far into a round.
 */
export function stageShot(name, { dictionary, random }) {
  const round = createRound({ dictionary, random, startWord: 'stare' });
  if (name === 'play') {
    play(round, PLAY_WORDS);
    typeWord(round, 'lem');
    round.state.timeLeft = 47.2;
    return { screen: 'play', round };
  }
  if (name === 'miss') {
    play(round, ['react', 'actor']);
    typeWord(round, 'music');
    round.submit();
    round.state.timeLeft = 71.6;
    return { screen: 'play', round };
  }
  if (name === 'end') {
    play(round, END_WORDS.slice(0, 12));
    round.hint();
    play(round, END_WORDS.slice(12));
    round.state.timeLeft = 0;
    round.finish();
    return { screen: 'end', round, best: round.state.score, newBest: true };
  }
  return { screen: 'title', round, best: 0 };
}
