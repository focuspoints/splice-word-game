// Boot and the screen flow: how to play → round → end → round again. The fuse ticks on
// requestAnimationFrame; every key press or click goes through `command`.
//
// ?seed=N fixes the opening word. ?shot=start|play|miss|end stages that screen with scripted
// keystrokes instead of waiting for input, then sets window.__shotReady for a screenshot.
import { createDictionary } from './dictionary.js';
import { createRandom } from './random.js';
import { createRound } from './round.js';
import { listen } from './input.js';
import { createUI } from './ui.js';
import { readBest, saveBest } from './storage.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const dictionary = createDictionary();
const random = createRandom(seed);
const ui = createUI();

function runShot(name) {
  const scene = stageShot(name, { dictionary, random });
  const paint = () => {
    if (scene.screen === 'play') ui.drawPlay(scene.round);
    else if (scene.screen === 'end') ui.drawEnd(scene.round, scene.best, scene.newBest);
    else ui.drawTitle(scene.best, dictionary.size);
  };
  document.body.classList.add('still');
  document.fonts.ready.then(() => {
    paint();
    requestAnimationFrame(() => {
      paint();
      window.__shotReady = true;
    });
  });
}

function runGame() {
  let screen = 'title';
  let round = null;
  let best = readBest();
  let last = performance.now();

  function startRound() {
    round = createRound({ dictionary, random });
    screen = 'play';
    ui.drawPlay(round);
  }

  function endRound() {
    screen = 'end';
    const newBest = round.state.score > best;
    if (newBest) {
      best = round.state.score;
      saveBest(best);
    }
    ui.drawEnd(round, best, newBest);
  }

  function toTitle() {
    screen = 'title';
    ui.drawTitle(best, dictionary.size);
  }

  function command(name, letter) {
    if (screen === 'play') {
      if (name === 'letter') round.type(letter);
      else if (name === 'back') round.erase();
      else if (name === 'enter') round.submit();
      else if (name === 'hint') round.hint();
      else if (name === 'escape') round.finish();
      if (round.state.over) endRound();
      else ui.drawPlay(round);
      return;
    }
    if (name === 'enter') startRound();
    else if (screen === 'end' && (name === 'help' || (name === 'letter' && letter === 'h') || name === 'escape')) toTitle();
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const seconds = Math.min((now - last) / 1000, 0.25);
    last = now;
    if (screen !== 'play') return;
    round.tick(seconds);
    if (round.state.over) endRound();
    else ui.drawPlay(round);
  }

  // A hidden tab stops the fuse rather than letting it burn unseen.
  document.addEventListener('visibilitychange', () => {
    last = performance.now();
  });

  listen(command);
  toTitle();
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
