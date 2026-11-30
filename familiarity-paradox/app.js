'use strict';
const kind = document.body.dataset.collection;
const itemName = kind === 'research' ? 'study' : 'passage';
const plural = kind === 'research' ? 'studies' : 'passages';
const byId = id => document.getElementById(id);
const node = (tag, text, className) => {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
};
const link = (text, href) => {
  const a = node('a', text); a.href = href;
  if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  return a;
};
const button = (text, className, action) => {
  const b = node('button', text, className); b.type = 'button'; b.addEventListener('click', action); return b;
};
const motion = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
let toastTimer;
function toast(message) {
  byId('toast').textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => byId('toast').textContent = '', 3500);
}
async function readJSON(path) {
  const response = await fetch(path, {cache:'no-cache'});
  if (!response.ok) throw new Error(`Could not load ${path}`);
  return response.json();
}
async function start() {
  const {facets, cards: allCards} = await readJSON('content.json');
  const indexed = new Map(allCards.map(card => [card.id, card]));
  const cards = allCards.filter(card => card.collection === kind);
  const selected = Object.fromEntries(facets.map(f => [f.id, new Set()]));
  const rendered = new Map();
  const inputs = [];
  const groups = [];
  let lastSurprise;
  const passageURL = c => `${c.collection === 'research' ? 'research.html' : './'}#${c.id}`;
  const tagsFor = (c, id) => c.tags[id] || [];
  function matches(c, ignore) {
    return facets.every(f => f.id === ignore || !selected[f.id].size || tagsFor(c, f.id).some(t => selected[f.id].has(t)));
  }
  function clear() { Object.values(selected).forEach(values => values.clear()); apply(); }
  function filter(facet, term) {
    selected[facet].add(term); apply();
    byId('collection').scrollIntoView({behavior:motion(), block:'start'});
  }
  function apply() {
    let total = 0;
    for (const c of cards) { const show = matches(c); rendered.get(c.id).hidden = !show; if (show) total++; }
    byId('count').textContent = `${total} ${total === 1 ? itemName : plural}`;
    byId('empty').hidden = total > 0;
    byId('surprise').disabled = total === 0;
    byId('active-filters').replaceChildren();
    for (const {input, number, label, facet, term} of inputs) {
      const count = cards.filter(c => matches(c, facet) && tagsFor(c, facet).includes(term)).length;
      input.checked = selected[facet].has(term);
      input.disabled = count === 0 && !input.checked;
      number.textContent = count;
      input.setAttribute('aria-label', `${label}, ${count} ${count === 1 ? itemName : plural}`);
      if (input.checked) byId('active-filters').append(button(`${label} ×`, 'selected-filter', () => { selected[facet].delete(term); apply(); }));
    }
    byId('all').setAttribute('aria-pressed', String(Object.values(selected).every(v => !v.size)));
    for (const {heading, members} of groups) heading.hidden = !members.some(c => matches(c));
  }
  for (const f of facets) {
    const detail = node('details', undefined, 'facet');
    detail.append(node('summary', f.label));
    const options = node('div', undefined, 'facet-options');
    for (const [term, label] of Object.entries(f.terms)) {
      if (!cards.some(c => tagsFor(c, f.id).includes(term))) continue;
      const row = node('label', undefined, 'facet-option');
      const input = node('input'); input.type = 'checkbox'; input.dataset.facet = f.id; input.value = term;
      const number = node('span', '', 'number'); number.setAttribute('aria-hidden', 'true');
      input.addEventListener('change', () => { input.checked ? selected[f.id].add(term) : selected[f.id].delete(term); apply(); });
      row.append(input, node('span', label, 'label'), number); options.append(row);
      inputs.push({input, number, label, facet:f.id, term});
    }
    detail.append(options); byId('facets').append(detail);
  }
  function render(c, featured) {
    const article = node('article', undefined, `passage${featured ? ' featured' : ''}`);
    article.id = c.id; article.tabIndex = -1;
    const head = node('div', undefined, 'card-head');
    const heading = node('div'); heading.append(node('h2', c.author), node('p', c.angle, 'angle'));
    head.append(heading, node('span', c.date, 'date')); article.append(head);
    article.append(node('p', `${c.authorship === 'lead' ? 'Lead author · ' : ''}${c.short_background}`, 'author-connections'));
    if (c.setting) article.append(node('p', `Study setting · ${c.setting}`, 'author-connections'));
    const quote = node('blockquote', undefined, 'quote'); quote.cite = c.url; quote.append(node('p', `“${c.quote}”`)); article.append(quote);
    if (c.translation) article.append(node('p', c.translation, 'translation'));
    article.append(node('p', c.context, 'context'));
    const tags = node('div', undefined, 'card-tags'); tags.setAttribute('aria-label', 'Browse related passages');
    for (const f of facets) for (const term of tagsFor(c, f.id)) {
      const b = button(f.terms[term], 'tag', () => filter(f.id, term)); b.setAttribute('aria-label', `Filter by ${f.terms[term]}`); tags.append(b);
    }
    article.append(tags);
    const actions = node('div', undefined, 'card-actions');
    actions.append(link(c.linkLabel || 'Read the source', c.url));
    actions.append(button('Link to this passage', 'permalink', async () => {
      const url = new URL(passageURL(c), location.href); history.replaceState(null, '', url);
      try { await navigator.clipboard.writeText(url.href); toast('Passage link copied'); }
      catch { toast('Passage link is in the address bar'); }
    }));
    if (c.track) actions.append(button('Listen', 'permalink', () => openTrack(c.track)));
    article.append(actions);
    const source = node('details', undefined, 'source-note'); source.append(node('summary', 'Sources & context'));
    const citation = node('p'); citation.append(node('cite', c.work), document.createTextNode(`. ${c.citation}`)); source.append(citation);
    if (c.note) source.append(node('p', c.note));
    if (c.background_sources?.length) {
      const background = node('p');
      c.background_sources.forEach((url, i) => { if (i) background.append(document.createTextNode(' · ')); background.append(link(i ? 'Further background' : 'Author background', url)); });
      source.append(background);
    }
    article.append(source);
    if (c.related?.length) {
      const related = node('div', undefined, 'related');
      related.append(node('strong', kind === 'research' ? 'Read alongside' : 'In conversation with AI research'));
      for (const r of c.related) {
        const target = indexed.get(r.id); if (!target) continue;
        const p = node('p'); p.append(link(r.label || target.author, passageURL(target)), document.createTextNode(`. ${r.note}`)); related.append(p);
      }
      article.append(related);
    }
    rendered.set(c.id, article); return article;
  }
  const subsets = kind === 'research' ? [['AI studies', cards.filter(c => c.research_kind === 'ai')], ['Related research', cards.filter(c => c.research_kind !== 'ai')]] : [[null,cards]];
  for (const [title,members] of subsets) {
    if (title) { const heading = node('h2', title, 'study-group'); byId('cards').append(heading); groups.push({heading,members}); }
    for (const c of members) byId('cards').append(render(c, c === cards[0]));
  }
  for (const a of document.querySelectorAll('[data-collection-link]')) {
    a.querySelector('span').textContent = allCards.filter(c => c.collection === a.dataset.collectionLink).length;
    if (a.dataset.collectionLink === kind) a.setAttribute('aria-current', 'page');
  }
  byId('all').firstChild.textContent = kind === 'research' ? 'All studies ' : 'All passages ';
  byId('all-count').textContent = cards.length;
  byId('reset').textContent = `Show all ${plural}`;
  if (kind === 'research') {
    byId('collection-intro').textContent = 'AI studies and related research on repetition, recognition, and judgment. The links to passages are invitations to compare, not claims that the writers predicted these findings.';
    byId('collection').setAttribute('aria-label','AI and related studies');
  }
  byId('all').addEventListener('click', clear);
  byId('reset').addEventListener('click', clear);
  byId('surprise').addEventListener('click', () => {
    const active = cards.filter(c => matches(c));
    const pool = active.length > 1 ? active.filter(c => c !== lastSurprise) : active;
    if (!pool.length) return;
    const c = pool[Math.floor(Math.random() * pool.length)]; lastSurprise = c;
    const element = rendered.get(c.id); element.focus({preventScroll:true}); element.scrollIntoView({behavior:motion(),block:'start'});
    history.replaceState(null, '', `#${c.id}`);
  });
  function followHash() {
    const c = indexed.get(location.hash.slice(1));
    if (!c) return;
    if (c.collection !== kind) { location.replace(passageURL(c)); return; }
    clear(); requestAnimationFrame(() => rendered.get(c.id).scrollIntoView({block:'start'}));
  }
  window.addEventListener('hashchange', followHash);
  apply(); followHash();
}
let tracks = [];
let loadedTrack = null;
function stopPlayer() {
  byId('player').querySelector('audio')?.pause();
  byId('player').replaceChildren(); loadedTrack = null; byId('load-player').hidden = false;
}
function describeTrack() {
  const t = tracks.find(t => t.id === byId('track').value); if (!t) return;
  stopPlayer(); byId('track-credit').textContent = t.credit;
  const links = byId('track-links'); links.replaceChildren();
  if (t.words_url) links.append(link(t.words_label || 'Lyrics', t.words_url));
  links.append(link(t.type === 'youtube' ? 'Listen on YouTube' : 'Recording & credit', t.type === 'youtube' ? `https://www.youtube.com/watch?v=${t.video}` : t.url));
  if (t.passage) links.append(link('Read alongside', `./#${t.passage}`));
  if (t.license) links.append(link(t.license, t.license_url));
}
function loadPlayer() {
  const t = tracks.find(t => t.id === byId('track').value); if (!t || loadedTrack === t.id) return;
  stopPlayer();
  if (t.type === 'audio') {
    const audio = node('audio'); audio.controls = true; audio.preload = 'none'; audio.src = t.src;
    audio.setAttribute('aria-label', `${t.title} — ${t.artist}`); byId('player').append(audio);
  } else {
    const iframe = node('iframe'); iframe.title = `${t.title} — ${t.artist}`;
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(t.video)}?rel=0`;
    iframe.allow = 'encrypted-media; picture-in-picture; fullscreen'; iframe.referrerPolicy = 'strict-origin-when-cross-origin'; iframe.allowFullscreen = true;
    byId('player').append(iframe);
  }
  loadedTrack = t.id; byId('load-player').hidden = true;
}
function openTrack(id) {
  if (!tracks.some(t => t.id === id)) return;
  byId('listening').open = true; byId('track').value = id; describeTrack(); loadPlayer();
  byId('listening').scrollIntoView({behavior:motion(),block:'nearest'});
}
async function startMusic() {
  tracks = await readJSON('music.json'); byId('track').replaceChildren();
  for (const t of tracks) { const option = node('option', `${t.artist} · ${t.title}`); option.value = t.id; byId('track').append(option); }
  describeTrack();
  byId('track').addEventListener('change', describeTrack);
  byId('load-player').addEventListener('click', loadPlayer);
  byId('listening').addEventListener('toggle', () => { if (!byId('listening').open) stopPlayer(); });
}
start().catch(error => { console.error(error); byId('count').textContent = 'The collection could not load. Please refresh the page.'; });
startMusic().catch(error => { console.error(error); byId('track-credit').textContent = 'Recordings could not load. Please refresh the page.'; byId('load-player').hidden = true; });
