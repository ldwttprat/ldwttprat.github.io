'use strict';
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
const musicData = readJSON('music.json');
async function start() {
  const [{facets, cards: allCards}, recordings] = await Promise.all([readJSON('content.json'), musicData.catch(() => [])]);
  let kind, itemName, plural;
  let cards = [];
  const indexed = new Map(allCards.map(card => [card.id, card]));
  const selected = Object.fromEntries(facets.map(f => [f.id, new Set()]));
  const rendered = new Map();
  const inputs = [];
  const groups = [];
  const pageSize = 6;
  let currentPage = 1;
  let lastSurprise;
  const passageURL = c => `${c.collection === 'research' ? 'research.html' : './'}#${c.id}`;
  const tagsFor = (c, id) => c.tags[id] || [];
  function matches(c, ignore) {
    return facets.every(f => f.id === ignore || !selected[f.id].size || tagsFor(c, f.id).some(t => selected[f.id].has(t)));
  }
  function writeURL(hash = '', replace = false) {
    const url = new URL(location.href);
    url.search = '';
    for (const [facet, terms] of Object.entries(selected)) {
      if (terms.size) url.searchParams.set(facet, [...terms].join(','));
    }
    if (currentPage > 1) url.searchParams.set('page', currentPage);
    url.hash = hash;
    history[replace ? 'replaceState' : 'pushState'](null, '', url);
  }
  function readingTop() {
    byId('reading-top').focus({preventScroll:true});
    byId('reading-top').scrollIntoView({behavior:motion(), block:'start'});
  }
  function changedFilters() { currentPage = 1; apply(); writeURL(); }
  function clear() { Object.values(selected).forEach(values => values.clear()); changedFilters(); }
  function filter(facet, term) {
    selected[facet].add(term); changedFilters(); readingTop();
  }
  function goToPage(page) {
    currentPage = page; apply(); writeURL(); readingTop();
  }
  function showEntry(c, updateURL = true) {
    if (!matches(c)) Object.values(selected).forEach(values => values.clear());
    currentPage = Math.floor(cards.filter(c => matches(c)).indexOf(c) / pageSize) + 1;
    apply();
    if (updateURL) writeURL(c.id);
    const element = rendered.get(c.id);
    element.focus({preventScroll:true});
    element.scrollIntoView({behavior:updateURL ? motion() : 'instant', block:'start'});
  }
  function pagination(total) {
    const pages = Math.ceil(total / pageSize);
    for (const id of ['pages-top', 'pages-bottom']) {
      const nav = byId(id); nav.replaceChildren(); nav.hidden = pages < 2;
      if (pages < 2) continue;
      const previous = button('← Previous', 'page-button', () => goToPage(currentPage - 1));
      previous.disabled = currentPage === 1;
      const next = button('Next →', 'page-button', () => goToPage(currentPage + 1));
      next.disabled = currentPage === pages;
      const label = node('label', 'Page ', 'page-picker');
      const select = node('select'); select.setAttribute('aria-label', 'Choose a page');
      for (let page = 1; page <= pages; page++) {
        const option = node('option', `${page} of ${pages}`); option.value = page; select.append(option);
      }
      select.value = currentPage;
      select.addEventListener('change', () => goToPage(Number(select.value)));
      label.append(select); nav.append(previous, label, next);
    }
  }
  const arlequins = ['sand', 'fokine', 'early', 'front', 'meissen', 'martinelli', 'profile', 'puppet', 'caylus'];
  const entrances = new IntersectionObserver(items => {
    for (const item of items) if (item.isIntersecting) {
      item.target.classList.add('arrived'); entrances.unobserve(item.target);
    }
  }, {threshold:0.2});
  function sprinkleArlequins(pageCards) {
    entrances.disconnect();
    for (const image of document.querySelectorAll('.arlequin-interlude')) image.remove();
    if (!pageCards.length) return;
    const seed = currentPage - 1 + (kind === 'research' ? Math.ceil(allCards.filter(c => c.collection === 'passages').length / pageSize) : 0);
    const choices = [seed % arlequins.length, (seed + 3 + Math.floor(seed / arlequins.length)) % arlequins.length];
    const slots = [Math.min(seed % 2, pageCards.length - 1)];
    if (pageCards.length > 3) slots.push(Math.min(4 + seed % 2, pageCards.length - 1));
    slots.forEach((slot, i) => {
      const character = arlequins[choices[i]];
      const stage = node('div', undefined, `arlequin-interlude ${((seed + i) % 2) ? 'from-left' : 'from-right'}`);
      stage.setAttribute('aria-hidden', 'true');
      const image = node('img', undefined, 'arlequin-sprinkle');
      image.src = `assets/arlequin-${character}.png`; image.alt = ''; image.loading = 'lazy'; image.draggable = false;
      const height = character === 'puppet' ? 210 : 112 + ((seed * 7 + i * 19) % 35);
      stage.style.setProperty('--figure-height', `${height}px`);
      stage.style.setProperty('--figure-turn', `${[-8, 5, -4, 8, 2, -6][(seed + i) % 6]}deg`);
      stage.style.setProperty('--figure-inset', `${3 + (seed * 11 + i * 23) % 36}%`);
      stage.append(image);
      const target = rendered.get(pageCards[slot].id);
      target.before(stage); entrances.observe(stage);
    });
  }
  function apply() {
    const active = cards.filter(c => matches(c));
    const total = active.length;
    currentPage = Math.max(1, Math.min(currentPage, Math.ceil(total / pageSize) || 1));
    const offset = (currentPage - 1) * pageSize;
    const visible = new Set(active.slice(offset, offset + pageSize).map(c => c.id));
    for (const c of cards) rendered.get(c.id).hidden = !visible.has(c.id);
    byId('count').textContent = total ? `${offset + 1}–${Math.min(offset + pageSize, total)} of ${total} ${total === 1 ? itemName : plural}` : `0 ${plural}`;
    pagination(total);
    sprinkleArlequins(active.slice(offset, offset + pageSize));
    const index = byId('entry-index'); index.replaceChildren();
    const prompt = node('option', total ? 'Choose a writer or work…' : 'No matching entries'); prompt.value = ''; index.append(prompt);
    for (const c of [...active].sort((a,b) => a.author.localeCompare(b.author))) {
      const option = node('option', `${c.author} · ${c.work}`); option.value = c.id; index.append(option);
    }
    index.disabled = total === 0;
    byId('empty').hidden = total > 0;
    byId('surprise').disabled = total === 0;
    byId('active-filters').replaceChildren();
    for (const {input, number, label, facet, term} of inputs) {
      const count = cards.filter(c => matches(c, facet) && tagsFor(c, facet).includes(term)).length;
      input.checked = selected[facet].has(term);
      input.disabled = count === 0 && !input.checked;
      number.textContent = count;
      input.setAttribute('aria-label', `${label}, ${count} ${count === 1 ? itemName : plural}`);
      if (input.checked) byId('active-filters').append(button(`${label} ×`, 'selected-filter', () => { selected[facet].delete(term); changedFilters(); }));
    }
    byId('all').setAttribute('aria-pressed', String(Object.values(selected).every(v => !v.size)));
    for (const {heading, members} of groups) heading.hidden = !members.some(c => visible.has(c.id));
  }
  function renderFacets() {
  for (const f of facets) {
    const detail = node('details', undefined, 'facet');
    detail.append(node('summary', f.label));
    const options = node('div', undefined, 'facet-options');
    for (const [term, label] of Object.entries(f.terms)) {
      if (!cards.some(c => tagsFor(c, f.id).includes(term))) continue;
      const row = node('label', undefined, 'facet-option');
      const input = node('input'); input.type = 'checkbox'; input.dataset.facet = f.id; input.value = term;
      const number = node('span', '', 'number'); number.setAttribute('aria-hidden', 'true');
      input.addEventListener('change', () => { input.checked ? selected[f.id].add(term) : selected[f.id].delete(term); changedFilters(); });
      row.append(input, node('span', label, 'label'), number); options.append(row);
      inputs.push({input, number, label, facet:f.id, term});
    }
    detail.append(options); byId('facets').append(detail);
  }
  }
  function render(c, featured) {
    const article = node('article', undefined, `passage${featured ? ' featured' : ''}`);
    article.id = c.id; article.tabIndex = -1;
    const head = node('div', undefined, 'card-head');
    const heading = node('div'); heading.append(node('h2', c.author));
    heading.append(node('p', `${c.country} · ${c.date}`, 'author-connections'));
    head.append(heading); article.append(head);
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
    actions.append(button('Link to this entry', 'permalink', async () => {
      const url = new URL(passageURL(c), location.href); history.replaceState(null, '', url);
      try { await navigator.clipboard.writeText(url.href); toast('Entry link copied'); }
      catch { toast('Entry link is in the address bar'); }
    }));
    if (c.track) actions.append(button('Listen', 'permalink', () => openTrack(c.track)));
    article.append(actions);
    const source = node('details', undefined, 'source-note'); source.append(node('summary', 'Sources'));
    const citation = node('p'); citation.append(node('cite', c.work), document.createTextNode(`. ${c.citation}`)); source.append(citation);
    if (c.background_url) {
      const background = node('p'); background.append(link('Explore further', c.background_url)); source.append(background);
    }
    const recording = recordings.find(t => t.id === c.track);
    if (recording) {
      const credit = node('p', `${recording.credit} `);
      credit.append(link('Recording', recording.url));
      if (recording.license) credit.append(document.createTextNode(' · '), link(recording.license, recording.license_url));
      source.append(credit);
    }
    article.append(source);
    rendered.set(c.id, article); return article;
  }
  function renderCollection(nextKind) {
    kind = nextKind;
    itemName = kind === 'research' ? 'study' : 'passage';
    plural = kind === 'research' ? 'studies' : 'passages';
    cards = allCards.filter(card => card.collection === kind);
    rendered.clear(); inputs.length = 0; groups.length = 0;
    byId('cards').replaceChildren(); byId('facets').replaceChildren();
    renderFacets();
    document.body.dataset.collection = kind;
    document.title = `${kind === 'research' ? 'AI & related studies · ' : ''}The Familiarity Paradox · Lindsey DeWitt Prat`;
    document.querySelector('#collection > h2').textContent = kind === 'research' ? 'AI & related studies' : 'The passages';
    document.querySelector('.skip').textContent = kind === 'research' ? 'Skip to studies' : 'Skip to passages';
  if (kind === 'research') cards.sort((a,b) => Number(b.research_kind === 'ai') - Number(a.research_kind === 'ai'));
  const subsets = kind === 'research' ? [['AI studies', cards.filter(c => c.research_kind === 'ai')], ['Related research', cards.filter(c => c.research_kind !== 'ai')]] : [[null,cards]];
  for (const [title,members] of subsets) {
    if (title) { const heading = node('h2', title, 'study-group'); byId('cards').append(heading); groups.push({heading,members}); }
    for (const c of members) byId('cards').append(render(c, c === cards[0]));
  }
  for (const a of document.querySelectorAll('[data-collection-link]')) {
    a.querySelector('span').textContent = allCards.filter(c => c.collection === a.dataset.collectionLink).length;
    if (a.dataset.collectionLink === kind) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  byId('all').firstChild.textContent = kind === 'research' ? 'All studies ' : 'All passages ';
  byId('all-count').textContent = cards.length;
  byId('reset').textContent = `Show all ${plural}`;
  if (kind === 'research') {
    byId('collection-intro').textContent = 'AI studies and related research on repetition, recognition, and judgment.';
    byId('collection').setAttribute('aria-label','AI and related studies');
  } else {
    byId('collection-intro').textContent = 'Browse by curiosity, follow a connection, or let a song take you somewhere.';
    byId('collection').setAttribute('aria-label','Passages');
  }
  }
  byId('all').addEventListener('click', clear);
  byId('reset').addEventListener('click', clear);
  byId('entry-index').addEventListener('change', event => {
    const c = indexed.get(event.target.value); if (c) showEntry(c);
  });
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target.closest('a');
    if (!anchor || anchor.target === '_blank') return;
    const url = new URL(anchor.href, location.href);
    const base = new URL('./', location.href).pathname;
    const collectionPath = [base, `${base}index.html`, `${base}research.html`].includes(url.pathname);
    if (url.origin !== location.origin || !collectionPath) return;
    const c = indexed.get(url.hash.slice(1));
    if (c) {
      event.preventDefault();
      if (c.collection === kind) showEntry(c);
      else { history.pushState(null, '', passageURL(c)); followHash(); }
    } else if (anchor.matches('[data-collection-link], .topnote')) {
      event.preventDefault();
      history.pushState(null, '', url); followHash();
      if (anchor.matches('.topnote')) window.scrollTo({top:0, behavior:motion()});
      else readingTop();
    }
  });
  function surprise() {
    const active = cards.filter(c => matches(c));
    const pool = active.length > 1 ? active.filter(c => c !== lastSurprise) : active;
    if (!pool.length) return;
    const c = pool[Math.floor(Math.random() * pool.length)]; lastSurprise = c;
    showEntry(c);
  }
  byId('surprise').addEventListener('click', surprise);
  function followHash() {
    const target = indexed.get(location.hash.slice(1));
    const nextKind = target?.collection || (location.pathname.endsWith('/research.html') ? 'research' : 'passages');
    if (nextKind !== kind) renderCollection(nextKind);
    const params = new URL(location.href).searchParams;
    for (const f of facets) selected[f.id] = new Set((params.get(f.id) || '').split(',').filter(term => term in f.terms));
    const page = Number(params.get('page'));
    currentPage = Number.isSafeInteger(page) && page > 0 ? page : 1;
    apply();
    const c = indexed.get(location.hash.slice(1));
    if (!c) return;
    requestAnimationFrame(() => showEntry(c, false));
  }
  window.addEventListener('hashchange', followHash);
  window.addEventListener('popstate', followHash);
  followHash();
}
let tracks = [];
let loadedTrack = null;
function stopPlayer() {
  byId('player').querySelector('audio')?.pause();
  byId('player').replaceChildren(); loadedTrack = null;
  byId('player').hidden = true; byId('play-track').hidden = false;
}
function describeTrack() {
  const t = tracks.find(t => t.id === byId('track').value); if (!t) return;
  byId('track-context').textContent = t.context;
  byId('track-image').src = `https://i.ytimg.com/vi/${encodeURIComponent(t.video)}/hqdefault.jpg`;
  byId('play-track').setAttribute('aria-label', `Play ${t.title}`);
  byId('track-entry').href = `./#${t.passage}`;
  byId('track-entry').textContent = 'Read the entry';
  byId('track-entry').setAttribute('aria-label', `Read the entry for ${t.title}`);
}
function loadPlayer(autoplay = false) {
  const t = tracks.find(t => t.id === byId('track').value); if (!t || loadedTrack === t.id) return;
  stopPlayer();
  if (t.type === 'audio') {
    const audio = node('audio'); audio.controls = true; audio.preload = 'metadata'; audio.src = t.src;
    audio.setAttribute('aria-label', `${t.title} — ${t.artist}`); byId('player').append(audio);
    if (autoplay) audio.play().catch(() => {});
  } else {
    const iframe = node('iframe'); iframe.title = `${t.title} — ${t.artist}`;
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(t.video)}?rel=0${autoplay ? '&autoplay=1' : ''}`;
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; iframe.referrerPolicy = 'strict-origin-when-cross-origin'; iframe.allowFullscreen = true;
    byId('player').append(iframe);
  }
  loadedTrack = t.id;
  byId('play-track').hidden = true; byId('player').hidden = false;
}
function openTrack(id) {
  if (!tracks.some(t => t.id === id)) return;
  byId('track').value = id; describeTrack();
  loadPlayer(true); toggleMusic(true);
}
function toggleMusic(open) {
  byId('listening').hidden = !open;
  byId('music-toggle').setAttribute('aria-expanded', String(open));
  byId('music-toggle').textContent = open ? '♫ Minimize' : (loadedTrack ? '♫ Music' : '♫ Listen');
  if (!open) byId('music-toggle').focus({preventScroll:true});
}
async function startMusic() {
  tracks = await musicData; byId('track').replaceChildren();
  for (const t of tracks) { const option = node('option', `${t.title} · ${t.artist}`); option.value = t.id; byId('track').append(option); }
  describeTrack();
  byId('track').addEventListener('change', () => {
    const hadPlayer = loadedTrack !== null;
    stopPlayer(); describeTrack();
    if (hadPlayer) loadPlayer(true);
  });
  byId('play-track').addEventListener('click', () => loadPlayer(true));
}
byId('music-toggle').addEventListener('click', () => toggleMusic(byId('listening').hidden));
byId('stop-music').addEventListener('click', () => { stopPlayer(); toggleMusic(false); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !byId('listening').hidden) toggleMusic(false); });
start().catch(error => { console.error(error); byId('count').textContent = 'The collection could not load. Please refresh the page.'; });
startMusic().catch(error => { console.error(error); byId('track-context').textContent = 'Recordings could not load. Please refresh the page.'; });
const topbar = document.querySelector('.topbar');
new ResizeObserver(() => document.documentElement.style.setProperty('--header-height', `${topbar.getBoundingClientRect().height}px`)).observe(topbar);
function updateBackToTop() { byId('back-to-top').hidden = window.scrollY < 400; }
window.addEventListener('scroll', updateBackToTop, {passive:true});
byId('back-to-top').addEventListener('click', event => {
  event.preventDefault();
  window.scrollTo({top:0, behavior:motion()});
  byId('page-title').tabIndex = -1; byId('page-title').focus({preventScroll:true});
});
updateBackToTop();
