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
let pattern = 63;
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
  document.getElementById('pattern-note').textContent = notes[value] || '';
  document.getElementById('pattern-note').hidden = !notes[value];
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

// A black-and-white introduction to the two forms.
const polarities = {
  yin: {name:'Yin 陰', traits:'Shade · coolness · rest · receptivity', text:'Yin names the shady, cooler, more receptive side of a relationship. In the Changes, it is represented by a broken line.'},
  yang: {name:'Yang 陽', traits:'Light · warmth · movement · activity', text:'Yang names the sunny, warmer, more active side of a relationship. In the Changes, it is represented by a solid line.'}
};
function showPolarity(name) {
  const item = polarities[name];
  document.getElementById('polarity-name').textContent = item.name;
  document.getElementById('polarity-traits').textContent = item.traits;
  document.getElementById('polarity-description').textContent = item.text;
  document.getElementById('polarity-line').classList.toggle('broken', name === 'yin');
  document.querySelectorAll('[data-polarity]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.polarity === name)));
}
document.querySelectorAll('[data-polarity]').forEach(button => {
  button.addEventListener('click', () => showPolarity(button.dataset.polarity));
  button.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); showPolarity(button.dataset.polarity); }
  });
});

const taijiMark = '<circle cx="50" cy="50" r="49" fill="#000"/><path d="M50 1 A49 49 0 0 1 50 99 A24.5 24.5 0 0 1 50 50 A24.5 24.5 0 0 0 50 1Z" fill="#fff"/><circle cx="50" cy="25.5" r="7" fill="#fff"/><circle cx="50" cy="74.5" r="7" fill="#000"/><circle cx="50" cy="50" r="49" fill="none" stroke="#000"/>';
const stages = [
  ['One whole','Taiji names the whole before yin and yang are distinguished. The black-and-white symbol pictures their relationship within it.'],
  ['Two forms','One solid line, one broken line. These are the two possibilities from which every pattern is built.'],
  ['Four images','Add a line above each of the first two. Each branches into two possibilities, making four. These can picture the seasons: growing yang in spring, full yang in summer, growing yin in autumn, and full yin in winter.'],
  ['Eight trigrams','Add another line and four becomes eight. Each three-line figure is a trigram. The eight are associated with images of the natural world, from heaven and earth to water and fire.'],
  ['Sixteen patterns','Add a fourth line. Each of the eight trigrams can take a solid or a broken line above it, producing sixteen patterns. In each pair, the lower three lines stay the same.'],
  ['Thirty-two patterns','A fifth line doubles the possibilities again. Sixteen becomes thirty-two. Each pair differs only in the new line at the top.'],
  ['Sixty-four hexagrams','A sixth line brings us to sixty-four. Each figure is now a hexagram: two trigrams stacked together. Eight possible lower trigrams times eight possible upper trigrams gives the same total.']
];
function orderedPatterns(count) {
  let values = [0];
  for (let level = 0; level < count; level++) values = values.flatMap(value => [value | (1 << level), value]);
  return values;
}
function smallPattern(bits, count, colorTop = false) {
  let content = '';
  for (let line = 0; line < count; line++) {
    const y = (count - 1 - line) * 10;
    const color = colorTop && line === count - 1 ? '#e34234' : '#000';
    content += `<g fill="${color}">` + (bits & (1 << line)
      ? `<rect x="0" y="${y}" width="48" height="6"/>`
      : `<rect x="0" y="${y}" width="20" height="6"/><rect x="28" y="${y}" width="20" height="6"/>`) + '</g>';
  }
  return `<svg viewBox="0 0 48 ${count * 10 - 4}" aria-hidden="true">${content}</svg>`;
}
function branchingTree(count) {
  let content = `<g transform="translate(465,5) scale(.7)">${taijiMark}</g>`;
  for (let row = 1; row <= count; row++) {
    const values = orderedPatterns(row);
    const y = 110 + (row - 1) * 125;
    values.forEach((value, index) => {
      const x = (index + .5) * 1000 / values.length;
      const parentX = (Math.floor(index / 2) + .5) * 1000 / (values.length / 2);
      const parentY = row === 1 ? 75 : 110 + (row - 2) * 125 + (row - 1) * 15;
      content += `<path d="M${parentX} ${parentY}V${y - 28}H${x}V${y - 9}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/>`;
      for (let line = 0; line < row; line++) {
        const lineY = y + (row - 1 - line) * 15;
        const color = row === count && line === row - 1 ? '#e34234' : '#000';
        content += value & (1 << line)
          ? `<rect x="${x - 37}" y="${lineY}" width="74" height="9" fill="${color}"/>`
          : `<path d="M${x - 37} ${lineY}h31v9h-31z M${x + 6} ${lineY}h31v9h-31z" fill="${color}"/>`;
      }
    });
  }
  return `<svg class="branch-tree" viewBox="0 0 1000 ${110 + count * 125}" aria-hidden="true">${content}</svg>`;
}
let stage = 0;
function showStage(value) {
  stage = value;
  document.getElementById('stage-title').textContent = stages[value][0];
  document.getElementById('stage-description').textContent = stages[value][1];
  document.querySelectorAll('[data-stage]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.stage) === value)));
  const diagram = document.getElementById('unfold-diagram');
  const key = document.getElementById('stage-key');
  key.innerHTML = '';
  if (value === 0) diagram.innerHTML = `<svg class="one-whole" viewBox="0 0 100 100">${taijiMark}</svg>`;
  else if (value <= 3) diagram.innerHTML = branchingTree(value);
  else {
    const patterns = orderedPatterns(value);
    diagram.innerHTML = '<div class="doubling-grid">' + Array.from({length:patterns.length / 2},(_, index) => `<div class="branch-pair">${smallPattern(patterns[index * 2],value,true)}${smallPattern(patterns[index * 2 + 1],value,true)}</div>`).join('') + '</div>';
  }
  if (value === 2) {
    key.innerHTML = '<div class="season-key">' + [[3,'Summer','Old yang'],[1,'Autumn','Young yin'],[2,'Spring','Young yang'],[0,'Winter','Old yin']].map(([bits,season,name]) => `<div>${smallPattern(bits,2)}<strong>${season}</strong><span>${name}</span></div>`).join('') + '</div>';
  }
  if (value === 3) key.innerHTML = '<div class="trigram-key">' + trigrams.map(t => `<div>${smallPattern(t.bits,3)}<strong>${t.name}</strong><small>${t.chinese}</small></div>`).join('') + '</div>';
  document.getElementById('previous-stage').disabled = value === 0;
  document.getElementById('next-stage').hidden = value === 6;
  document.getElementById('next-stage').textContent = value === 0 ? 'Show the two forms' : 'Add a line';
  document.getElementById('explore-patterns').hidden = value !== 6;
}
document.querySelectorAll('[data-stage]').forEach(button => button.addEventListener('click', () => showStage(Number(button.dataset.stage))));
document.getElementById('previous-stage').addEventListener('click', () => showStage(Math.max(0,stage - 1)));
document.getElementById('next-stage').addEventListener('click', () => {
  showStage(Math.min(6,stage + 1));
  if (stage === 6) document.getElementById('explore-patterns').focus();
});
showStage(0);

let changed = false;
function showChangingExample() {
  const bits = changed ? 33 : 13; // Lai’s 55 (Feng) becomes 27 (Yi).
  let content = '';
  for (let line = 0; line < 6; line++) {
    const y = 20 + (5 - line) * 46;
    const color = [2,3,5].includes(line) ? '#e34234' : '#000';
    content += `<text x="12" y="${y + 13}" font-family="monospace" font-size="13" fill="#555">${line + 1}</text>`;
    content += bits & (1 << line)
      ? `<rect x="44" y="${y}" width="240" height="17" fill="${color}"/>`
      : `<path d="M44 ${y}h100v17H44z M184 ${y}h100v17H184z" fill="${color}"/>`;
  }
  const title = changed ? '27 · Nourishment' : '55 · Abundance';
  document.getElementById('change-diagram').innerHTML = `<svg viewBox="0 0 300 285" aria-hidden="true">${content}</svg>`;
  document.getElementById('change-diagram').setAttribute('aria-label',`${title}. Lines 3, 4, and 6 ${changed ? 'have changed' : 'are changing'}.`);
  document.getElementById('change-title').textContent = title;
  document.getElementById('change-description').textContent = changed ? 'Lines 3 and 4 have become yin; line 6 has become yang. The other lines have stayed the same.' : 'The vermilion lines are changing. The other three stay as they are.';
  const button = document.getElementById('change-example');
  button.textContent = changed ? 'Show the original' : 'Show the change';
  button.setAttribute('aria-pressed',String(changed));
}
document.getElementById('change-example').addEventListener('click', () => { changed = !changed; showChangingExample(); });
showChangingExample();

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
