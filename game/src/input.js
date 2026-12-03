// Mouse and keyboard in one place: physical keys and the on-screen keyboard both turn into the
// same small set of commands (letter, enter, back, hint, escape, help).

const ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'back'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'enter'],
  ['hint', 'z', 'x', 'c', 'v', 'b', 'n', 'm', 'escape'],
];
const LABELS = { back: '⌫', enter: 'Splice ↵', hint: 'Hint ? −5s', escape: 'End Esc' };

export function keyboardHTML() {
  return ROWS.map((row) => `<div class="key-row">${row.map((key) => `<button type="button" class="key${key.length > 1 ? ` key-${key}` : ''}" data-key="${key}">${LABELS[key] ?? key.toUpperCase()}</button>`).join('')}</div>`).join('');
}

/** Call `on(command, letter)` for each key press or click; returns nothing, lives as long as the page. */
export function listen(on) {
  window.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key;
    let command = null;
    if (/^[a-zA-Z]$/.test(key)) command = 'letter';
    else if (key === 'Enter' || key === ' ') command = 'enter';
    else if (key === 'Backspace' || key === 'Delete') command = 'back';
    else if (key === '?' || key === '/' || key === 'Tab') command = 'hint';
    else if (key === 'Escape') command = 'escape';
    if (command === null) return;
    event.preventDefault();
    on(command, key.toLowerCase());
  });

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-key]');
    if (!button) return;
    const key = button.dataset.key;
    if (key.length === 1) on('letter', key);
    else on(key, '');
    button.blur();
  });
}
