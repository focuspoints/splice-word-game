// Letter tiles: the staircase of overlapping words (the heart of the play screen and the
// how-to-play demo), the one-line fused ribbon, and the logo. Everything returns HTML strings.
import { overlapInfo, previewOverlap } from './rules.js';

const esc = (ch) => ch.toUpperCase();
const level = (overlap) => `f${Math.min(overlap, 4)}`;

export function tile(ch, cls = '') {
  return `<span class="tile ${cls}">${esc(ch)}</span>`;
}

/** One word as one continuous strip of perforated tape: no gaps between its letters. */
const strip = (tiles, cls = '') => `<span class="strip ${cls}">${tiles.join('')}</span>`;

/** Column of every chain entry: each word starts where its shared letters sit under the word before. */
function columns(chain) {
  const cols = [0];
  for (let i = 1; i < chain.length; i += 1) {
    const prev = chain[i - 1];
    const entry = chain[i];
    cols.push(cols[i - 1] + prev.word.length - entry.overlap + (entry.kind === 'cut' ? 1 : 0));
  }
  return cols;
}

/** Per-letter classes for the chain: shared letters take the colour of their overlap on both rows, and the upper copy is welded to the lower one. */
function letterClasses(chain) {
  return chain.map((entry, i) => {
    const classes = new Array(entry.word.length).fill('');
    for (let j = 0; j < entry.overlap; j += 1) classes[j] = level(entry.overlap);
    const next = chain[i + 1];
    if (next && next.overlap > 0) {
      for (let j = entry.word.length - next.overlap; j < entry.word.length; j += 1) classes[j] = `${level(next.overlap)} join`;
    }
    return classes;
  });
}

/** The newest splice (or, with `named`, every splice) also names its overlap: Touch, Splice, Fuse, Weld. */
function badge(entry, newest = false, named = false) {
  if (entry.kind === 'start') return '<span class="badge start">start</span>';
  if (entry.kind === 'cut') return '<span class="badge cut">✂ cut</span>';
  const name = newest || named ? `<b>${overlapInfo(entry.overlap).label}</b> ` : '';
  return `<span class="badge ${level(entry.overlap)}${newest ? ' newest' : ''}">${name}×${entry.mult} +${entry.points}</span>`;
}

/**
 * The staircase: the last `rows` chain words, each shifted so its overlap sits under the word
 * before, plus (when `typed` is given) the word being typed, lined up where it would splice.
 * `width` is the pixels available; the tile size shrinks to fit the widest row. `named` labels
 * every badge with its overlap name, as on the how-to-play demo.
 */
export function stairHTML(chain, { typed = null, refused = null, rows = 4, width = 800, height = 0, maxTile = 64, minTile = 20, named = false } = {}) {
  const cols = columns(chain);
  const classes = letterClasses(chain);
  const first = Math.max(0, chain.length - rows);
  const lines = [];
  for (let i = first; i < chain.length; i += 1) lines.push({ col: cols[i], letters: [...chain[i].word].map((ch, j) => tile(ch, classes[i][j])), tail: badge(chain[i], typed !== null && i === chain.length - 1, named), len: chain[i].word.length });

  if (typed !== null) {
    const lastIndex = chain.length - 1;
    const last = chain[lastIndex];
    const end = cols[lastIndex] + last.word.length;
    const { overlap, align } = previewOverlap(last.word, typed);
    let col;
    let letters;
    let tail;
    if (typed.length === 0) {
      col = end - 1;
      letters = [tile(' ', 'cursor')];
      tail = '<span class="badge ghost">type here</span>';
    } else if (overlap === 0 || refused) {
      col = overlap === 0 ? end + 1 : end - align;
      letters = [...typed].map((ch) => tile(ch, 'typed miss'));
      tail = `<span class="badge miss">✗ ${refused ?? 'no overlap'}</span>`;
    } else {
      col = end - align;
      letters = [...typed].map((ch, j) => tile(ch, j < overlap ? `typed ${level(overlap)} preview` : 'typed'));
      letters.push(tile(' ', 'cursor'));
      const done = overlap === align && typed.length > overlap;
      tail = done ? `<span class="badge ${level(overlap)} preview">×${overlapInfo(overlap).mult}</span>` : '<span class="badge ghost">…</span>';
    }
    lines.push({ col, letters, tail, len: letters.length, typing: true });
  }

  const left = Math.min(...lines.map((l) => l.col));
  const span = Math.max(...lines.map((l) => l.col - left + l.len)) + 3;
  // Fit the widest row, and also the height the screen actually has (rows of 1.04 tiles + 0.24 gaps).
  const fitWidth = Math.floor(width / span);
  const fitHeight = height > 0 ? Math.floor(height / (lines.length * 1.28)) : Infinity;
  const size = Math.max(minTile, Math.min(maxTile, fitWidth, fitHeight));
  const html = lines.map((l) => `<div class="stair-row${l.typing ? ' typing' : ''}" style="padding-left:${(l.col - left) * size}px">${strip(l.letters, l.typing ? 'draft' : '')}${l.tail}</div>`).join('');
  return `<div class="stair-inner" style="--t:${size}px">${html}</div>`;
}

/**
 * The whole chain written as one fused strip: shared letters appear once, coloured by the biggest
 * overlap they are part of (the GE of STAGE+AGENT+GENTLE is in both AGE and GENT); a cut starts a new strip.
 */
export function ribbonHTML(chain) {
  const pieces = [];
  let letters = [];
  const flush = () => strip(letters.map(({ ch, overlap }) => tile(ch, overlap > 0 ? level(overlap) : '')));
  chain.forEach((entry, i) => {
    if (entry.kind === 'cut') {
      pieces.push(flush(), '<span class="scissors">✂</span>');
      letters = [];
    }
    const shared = i === 0 || entry.kind === 'cut' ? 0 : entry.overlap;
    for (let j = letters.length - shared; j < letters.length; j += 1) letters[j].overlap = Math.max(letters[j].overlap, shared);
    for (let j = shared; j < entry.word.length; j += 1) letters.push({ ch: entry.word[j], overlap: 0 });
  });
  pieces.push(flush());
  return pieces.join('');
}

/** SPLICE as two pieces of tape, SPLI and LICE, laid over each other at LI and taped there. */
export function logoHTML() {
  const piece = (letters, cls) => strip([...letters].map((ch) => tile(ch, 'LI'.includes(ch.toUpperCase()) ? 'f3' : '')), cls);
  return `${piece('spli', 'logo-a')}${piece('lice', 'logo-b')}<span class="logo-tape" aria-hidden="true"></span>`;
}
