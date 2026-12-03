// Draws the three screens from game state: how to play, the round, and the end of the round.
import { keyboardHTML } from './input.js';
import { logoHTML, ribbonHTML, stairHTML } from './tiles.js';

const $ = (id) => document.getElementById(id);
const SCREENS = ['title', 'play', 'end'];
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/** The example chain on the how-to-play screen, scored by the real rules. */
const DEMO_CHAIN = [
  { word: 'stage', overlap: 0, kind: 'start' },
  { word: 'agent', overlap: 3, mult: 3, points: 15, kind: 'word' },
  { word: 'gentle', overlap: 4, mult: 5, points: 30, kind: 'word' },
  { word: 'lemon', overlap: 2, mult: 2, points: 10, kind: 'word' },
];

export function createUI() {
  $('title-logo').innerHTML = logoHTML();
  $('keyboard').innerHTML = keyboardHTML();
  let lastPulse = -1;
  let lastChain = '';

  function show(name) {
    for (const screen of SCREENS) $(`screen-${screen}`).hidden = screen !== name;
  }

  function drawTitle(best, wordCount) {
    show('title');
    $('title-demo').innerHTML = stairHTML(DEMO_CHAIN, { rows: 4, width: 560, maxTile: 54, named: true });
    $('title-ribbon').innerHTML = ribbonHTML(DEMO_CHAIN);
    $('title-count').textContent = `${wordCount.toLocaleString('en-US')}-word SPLICE`;
    $('title-best').textContent = best > 0 ? `Your best: ${best} points` : 'Can you splice 200 points before the fuse runs out?';
  }

  function drawPlay(round) {
    show('play');
    const s = round.state;
    $('hud-score').textContent = String(s.score);
    $('hud-words').textContent = String(s.chain.filter((e) => e.kind === 'word').length);
    const seconds = Math.ceil(s.timeLeft);
    $('hud-time').textContent = `${seconds}s`;
    const fraction = Math.min(1, s.timeLeft / s.duration);
    $('fuse-burn').style.width = `${(fraction * 100).toFixed(2)}%`;
    $('screen-play').classList.toggle('low-time', s.timeLeft <= 15);

    const feedback = $('feedback');
    feedback.textContent = s.feedback.text;
    feedback.className = `feedback ${s.feedback.kind}`;
    if (s.pulse !== lastPulse) {
      lastPulse = s.pulse;
      // Restart the pop/shake animation on every new message.
      feedback.classList.remove('pop');
      void feedback.offsetWidth;
      feedback.classList.add('pop');
    }

    // Tiles are rebuilt only when the chain or the typed word changes, so the cursor keeps blinking.
    const stair = $('stair');
    const chainKey = `${s.chain.length}|${s.typed}|${s.refused}|${stair.clientWidth}x${stair.clientHeight}`;
    if (chainKey === lastChain) return;
    lastChain = chainKey;
    stair.innerHTML = stairHTML(s.chain, { typed: s.typed, refused: s.refused, rows: 4, width: stair.clientWidth || 820, height: stair.clientHeight || 0 });
    const ribbon = $('ribbon');
    ribbon.innerHTML = `<span class="ribbon-label">Chain</span><div class="ribbon-tiles">${ribbonHTML(s.chain)}</div>`;

    const words = s.chain.slice(1).map((e) => e.kind === 'cut'
      ? `<li class="cut"><span class="log-word">✂ ${e.word.toUpperCase()}</span><span class="log-pts">cut</span></li>`
      : `<li><span class="log-word"><b class="f${Math.min(e.overlap, 4)}">${e.word.slice(0, e.overlap).toUpperCase()}</b>${e.word.slice(e.overlap).toUpperCase()}</span><span class="log-pts">×${e.mult} +${e.points}</span></li>`);
    $('log-list').innerHTML = words.reverse().join('') || '<li class="empty">Nothing yet</li>';
  }

  function drawEnd(round, best, newBest) {
    show('end');
    const s = round.state;
    const st = s.stats;
    $('end-score').textContent = String(s.score);
    $('end-best').innerHTML = newBest ? '<span class="new-best">★ New best score! ★</span>' : `Best: ${best} points`;
    const words = s.chain.filter((e) => e.kind === 'word').length;
    const longest = st.bestOverlap
      ? `${st.bestOverlap.from.toUpperCase()} → ${st.bestOverlap.word.toUpperCase()}<small>${st.bestOverlap.overlap} letters shared</small>`
      : '—';
    const bestWord = st.bestWord ? `${st.bestWord.word.toUpperCase()}<small>+${st.bestWord.points} points</small>` : '—';
    const chainLetters = s.chain.reduce((n, e) => n + e.word.length - e.overlap, 0);
    $('end-stats').innerHTML = [
      ['Words spliced', `${words}`],
      ['Biggest overlap', longest],
      ['Best word', bestWord],
      ['Chain length', `${chainLetters}<small>letters · ${plural(st.hints, 'hint', 'hints')} · ${plural(st.misses, 'miss', 'misses')}</small>`],
    ].map(([label, value]) => `<div class="stat"><span class="stat-label">${label}</span><span class="stat-value">${value}</span></div>`).join('');
    $('end-ribbon-title').textContent = st.cuts > 0 ? 'Your chain, fused (✂ marks a cut)' : `Your chain, fused into one ${chainLetters}-letter word`;
    // Two even lines of tape, as big as fit: no stray letters left on a third line.
    const perLine = Math.ceil((chainLetters + st.cuts) / 2);
    const endRibbon = $('end-ribbon');
    endRibbon.style.setProperty('--t', `${Math.max(20, Math.min(42, Math.floor(1170 / perLine)))}px`);
    endRibbon.style.setProperty('--per-line', String(perLine));
    endRibbon.innerHTML = ribbonHTML(s.chain);
    $('end-words').innerHTML = s.chain.slice(1).map((e) => e.kind === 'cut'
      ? `<span class="chip cut">✂ ${e.word.toUpperCase()}</span>`
      : `<span class="chip"><b class="f${Math.min(e.overlap, 4)}">${e.word.slice(0, e.overlap).toUpperCase()}</b>${e.word.slice(e.overlap).toUpperCase()} <i>×${e.mult} +${e.points}</i></span>`).join('') || '<span class="chip">No splices this time</span>';
  }

  return { drawTitle, drawPlay, drawEnd };
}
