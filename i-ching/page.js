// Bit zero is the bottom line. A set bit represents a solid (yang) line.
const trigrams = [
  {bits:7, name:'Heaven', chinese:'Qián 乾'},
  {bits:3, name:'Lake', chinese:'Duì 兌'},
  {bits:5, name:'Fire', chinese:'Lí 離'},
  {bits:1, name:'Thunder', chinese:'Zhèn 震'},
  {bits:6, name:'Wind', chinese:'Xùn 巽'},
  {bits:2, name:'Water', chinese:'Kǎn 坎'},
  {bits:4, name:'Mountain', chinese:'Gèn 艮'},
  {bits:0, name:'Earth', chinese:'Kūn 坤'}
];
const byBits = new Map(trigrams.map(t => [t.bits, t]));
const notes = {
  63:'Qián 乾, hexagram 1. Six solid lines. The line statements include the dragon in hiding, in the field, and in flight. One figure, different moments for action.',
  0:'Kūn 坤, hexagram 2. Six broken lines. The imagery includes a mare; later commentators developed associations with earth and receptivity.',
  21:'Jìjì 既濟, hexagram 63, often translated as “After Completion.” Water above, fire below. Even an apparently settled arrangement can change.',
  42:'Wèijì 未濟, hexagram 64, often translated as “Before Completion.” Fire above, water below. The received sequence ends here, with things still unfinished.'
};
let pattern = 21;
const lineButtons = [];
const patternButtons = [];
const grid = document.getElementById('pattern-grid');

function lineSvg(bits, count = 6) {
  const rows = Array.from({length:count}, (_, index) => {
    const y = (count - 1 - index) * 10;
    return bits & (1 << index)
      ? `<rect x="0" y="${y}" width="48" height="6"/>`
      : `<rect x="0" y="${y}" width="20" height="6"/><rect x="28" y="${y}" width="20" height="6"/>`;
  }).join('');
  return `<svg viewBox="0 0 48 ${count * 10 - 4}" aria-hidden="true" focusable="false" fill="currentColor">${rows}</svg>`;
}

for (let index = 0; index < 6; index++) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'line-toggle';
  button.innerHTML = `<span class="line-number" aria-hidden="true">${index + 1}</span><span class="line-bar" aria-hidden="true"></span>`;
  button.addEventListener('click', () => showPattern(pattern ^ (1 << index)));
  lineButtons.push(button);
  document.getElementById('line-buttons').append(button);
}

trigrams.forEach(upper => trigrams.forEach(lower => {
  const value = (upper.bits << 3) | lower.bits;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'pattern-choice';
  button.dataset.pattern = value;
  button.setAttribute('aria-label', `${upper.name} over ${lower.name}`);
  button.title = `${upper.name} over ${lower.name}`;
  button.innerHTML = lineSvg(value);
  button.addEventListener('click', () => showPattern(value));
  grid.append(button);
  patternButtons.push(button);
}));

grid.addEventListener('keydown', event => {
  const index = patternButtons.indexOf(event.target);
  if (index < 0) return;
  const moves = {ArrowRight:1, ArrowLeft:-1, ArrowDown:8, ArrowUp:-8};
  let next;
  if (event.key in moves) next = Math.max(0, Math.min(63, index + moves[event.key]));
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = 63;
  else return;
  event.preventDefault();
  patternButtons.forEach((button, i) => button.tabIndex = i === next ? 0 : -1);
  patternButtons[next].focus();
});

trigrams.forEach(trigram => {
  const item = document.createElement('div');
  item.innerHTML = `${lineSvg(trigram.bits, 3)}<strong>${trigram.name}</strong><small>${trigram.chinese}</small>`;
  document.getElementById('trigram-key').append(item);
});

const presets = [...document.querySelectorAll('.presets button')];
presets.forEach(button => button.addEventListener('click', () => showPattern(Number(button.dataset.pattern))));

function showPattern(value) {
  pattern = value;
  const upper = byBits.get(value >> 3);
  const lower = byBits.get(value & 7);
  document.getElementById('upper-name').textContent = upper.name;
  document.getElementById('upper-chinese').textContent = upper.chinese;
  document.getElementById('lower-name').textContent = lower.name;
  document.getElementById('lower-chinese').textContent = lower.chinese;
  document.getElementById('pattern-title').textContent = `${upper.name} over ${lower.name}`;
  document.getElementById('grid-selection').textContent = `${upper.name} over ${lower.name}`;
  document.getElementById('pattern-note').textContent = notes[value] || 'These two trigrams form one of the book’s sixty-four hexagrams. Each has its own name, a statement about the whole figure, and statements for its individual lines.';
  lineButtons.forEach((button, index) => {
    const solid = Boolean(value & (1 << index));
    button.setAttribute('aria-label', `Line ${index + 1}${index === 0 ? ', bottom' : index === 5 ? ', top' : ''}, ${solid ? 'yang, solid' : 'yin, broken'}. Change to ${solid ? 'yin' : 'yang'}`);
    button.setAttribute('aria-pressed', String(solid));
    button.querySelector('.line-bar').classList.toggle('broken', !solid);
  });
  patternButtons.forEach(button => {
    const selected = Number(button.dataset.pattern) === value;
    button.setAttribute('aria-pressed', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  presets.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.pattern) === value)));
}
showPattern(pattern);
document.querySelector('.line-lab').hidden = false;

const dialog = document.getElementById('image-dialog');
const opener = document.querySelector('[data-zoom]');
opener.addEventListener('click', () => { dialog.showModal(); document.body.style.overflow = 'hidden'; });
document.getElementById('close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { document.body.style.overflow = ''; opener.focus(); });

function revealSource(hash) {
  if (!hash.startsWith('#source-')) return;
  const item = document.getElementById(hash.slice(1));
  if (!item) return;
  item.closest('details').open = true;
  requestAnimationFrame(() => item.scrollIntoView({block:'center'}));
}
document.querySelectorAll('a.ref').forEach(link => link.addEventListener('click', () => revealSource(link.hash)));
window.addEventListener('hashchange', () => revealSource(location.hash));
revealSource(location.hash);
const topButton = document.querySelector('.back-to-top');
function updateTopButton() { topButton.classList.toggle('on', document.querySelector('.hero').getBoundingClientRect().bottom < 90); }
window.addEventListener('scroll', updateTopButton, {passive:true});
window.addEventListener('resize', updateTopButton);
updateTopButton();
