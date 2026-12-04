'use strict';
const byId = id => document.getElementById(id);
const node = (tag, text, className) => {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
};
function describeOutsideLink(anchor) {
  const url = new URL(anchor.href, location.href);
  const base = new URL('./', location.href).pathname;
  if (url.origin === location.origin && [base, `${base}index.html`, `${base}research.html`].includes(url.pathname)) return;
  anchor.target = '_blank'; anchor.rel = 'noopener noreferrer';
  anchor.setAttribute('aria-describedby', 'new-tab-note');
  if (!anchor.title) anchor.title = 'Opens in a new tab';
  if (anchor.textContent.trim() && !anchor.textContent.includes('↗') && !anchor.querySelector('img,.external-link-mark')) {
    const mark = node('span', ' ↗', 'external-link-mark'); mark.setAttribute('aria-hidden', 'true');
    // Keep the arrow with the link's last word so it never starts a line on its own.
    const last = anchor.lastChild;
    const words = last && last.nodeType === Node.TEXT_NODE ? last.textContent.match(/^(.*\s)?(\S+)(\s*)$/s) : null;
    if (words) {
      const tail = node('span', undefined, 'link-tail');
      tail.append(words[2], mark);
      last.textContent = words[1] || '';
      anchor.append(tail);
    } else anchor.append(mark);
  }
}
const link = (text, href) => {
  const a = node('a', text); a.href = href;
  describeOutsideLink(a);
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
const displayAuthor = author => author.replace(/\s*\(composite text\)/gi, '');
function startThinkerCloud(cards) {
  const cloud = document.querySelector('.thinker-cloud');
  const first = ['zhuangzi-well-frog', 'maathai-changing-perspectives', 'novalis-romanticizing',
    'emezi-nigerian-english', 'sor-juana-everyone', 'leibniz', 'mitchell-both-sides', 'serres'];
  const ordered = [...first.map(id => cards.find(card => card.id === id)), ...cards].filter(Boolean);
  const names = [...new Set(ordered.map(card => displayAuthor(card.author)))];
  cloud.dataset.nameCount = String(names.length);
  const tracks = [...cloud.querySelectorAll('.name-track')];
  tracks.forEach((track, index) => {
    const offset = index ? Math.ceil(names.length / 2) : 0;
    const sequence = [...names.slice(offset), ...names.slice(0, offset)].join(' · ') + ' · ';
    track.replaceChildren(node('span', sequence), node('span', sequence));
  });
  const updateSpeed = () => tracks.forEach(track => {
    track.style.setProperty('--marquee-duration', `${track.scrollWidth / 2 / 32}s`);
  });
  document.fonts.ready.then(updateSpeed);
  new ResizeObserver(updateSpeed).observe(cloud);
  const updateVisibility = () => { cloud.classList.toggle('is-paused', document.hidden); };
  document.addEventListener('visibilitychange', updateVisibility);
  updateVisibility();
}
async function readJSON(path) {
  const response = await fetch(path, {cache:'no-cache'});
  if (!response.ok) throw new Error(`Could not load ${path}`);
  return response.json();
}
function startParade() {
  const stage = byId('arlequin-parade');
  const track = byId('parade-track');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  // Original PNG dimensions keep every cutout below its available pixel resolution.
  const figures = [
    ['sand', 939, 1676, .98, -4], ['fokine', 1061, 1482, .95, 3],
    ['early', 1133, 1388, .96, -2], ['front', 1280, 1610, .98, 3],
    ['meissen', 909, 1731, .98, 2], ['martinelli', 1009, 1559, .98, -3],
    ['profile', 1280, 1610, .98, 3], ['puppet', 754, 2084, 1, -2],
    ['caylus', 1233, 1275, .92, 2]
  ];
  let paused = false;
  let enabled = !preference.matches;
  let active = false;
  let nextAllowedAt = 0;
  let nextFigure = 0;
  let visitToken = 0;
  let scrollDistance = 0;
  let lastScrollY = window.scrollY;
  let viewportWidth = window.innerWidth;
  let viewportHeight = window.innerHeight;
  let pixelRatio = window.devicePixelRatio;
  function clearVisit(cooldown = true) {
    visitToken += 1;
    track.replaceChildren(); active = false; stage.hidden = true;
    if (cooldown) nextAllowedAt = performance.now() + 12000;
  }
  function heroIsVisible() {
    return document.querySelector('.hero').getBoundingClientRect().bottom >
      document.querySelector('.topbar').getBoundingClientRect().height + 90;
  }
  function cardsAreVisible() {
    const cards = byId('cards');
    if (!cards) return false;
    const bounds = cards.getBoundingClientRect();
    const readingTop = document.querySelector('.topbar').getBoundingClientRect().height +
      document.querySelector('.collection-nav').getBoundingClientRect().height;
    return bounds.top <= readingTop && bounds.bottom > readingTop + 160;
  }
  function requestVisit() {
    if (!enabled || document.hidden || active || !cardsAreVisible() || performance.now() < nextAllowedAt) return false;
    active = true; scrollDistance = 0; stage.hidden = false;
    const token = ++visitToken;
    const index = nextFigure++ % figures.length;
    const [name, width, height, scale, turn] = figures[index];
    const visitor = node('div', undefined, 'parade-visitor');
    const image = node('img', undefined, 'parade-figure');
    image.src = `assets/arlequin-${name}.png`; image.alt = ''; image.draggable = false;
    image.width = width; image.height = height; image.decoding = 'async';
    // Fit the rotated silhouette between the sticky navigation and floating controls.
    // Oversized viewport-relative images cropped off the head in the earlier design.
    const density = Math.max(1, window.devicePixelRatio || 1);
    const topInset = Math.max(
      document.querySelector('.topbar').getBoundingClientRect().bottom,
      document.querySelector('.collection-nav').getBoundingClientRect().bottom,
      byId('cards').getBoundingClientRect().top
    ) + 40;
    const bottomInset = window.innerWidth <= 520 ? 128 : 92;
    const availableHeight = Math.max(120, window.innerHeight - topInset - bottomInset);
    const radians = Math.abs(turn) * Math.PI / 180;
    const ratio = width / height;
    const rotatedHeight = Math.cos(radians) + ratio * Math.sin(radians);
    const rotatedWidth = ratio * Math.cos(radians) + Math.sin(radians);
    const displayHeight = Math.min(availableHeight * scale / rotatedHeight,
      (window.innerWidth - 40) / rotatedWidth, height / density);
    const boundsHeight = displayHeight * rotatedHeight;
    const centerY = topInset + availableHeight / 2;
    image.style.setProperty('--figure-height', `${displayHeight}px`);
    image.style.setProperty('--figure-turn', `${turn}deg`);
    visitor.style.setProperty('--visit-top', `${centerY - displayHeight / 2}px`);
    visitor.dataset.visibleTop = String(centerY - boundsHeight / 2);
    visitor.dataset.visibleBottom = String(centerY + boundsHeight / 2);
    visitor.append(image); track.replaceChildren(visitor);
    image.decode().then(() => {
      if (token !== visitToken) return;
      const clearance = Math.ceil(image.clientHeight * .15 + 30);
      const left = -image.clientWidth - clearance;
      const right = window.innerWidth + clearance;
      visitor.style.setProperty('--visit-from', `${index % 2 ? left : right}px`);
      visitor.style.setProperty('--visit-to', `${index % 2 ? right : left}px`);
      visitor.style.setProperty('--visit-duration', `${Math.max(9, Math.min(20, (right - left) / 140))}s`);
      visitor.classList.add('is-crossing');
    }).catch(() => { if (token === visitToken) clearVisit(); });
    visitor.addEventListener('animationend', () => { if (token === visitToken) clearVisit(); }, {once:true});
    return true;
  }
  preference.addEventListener('change', () => {
    enabled = !preference.matches && !paused;
    if (!enabled) clearVisit(false);
  });
  document.addEventListener('visibilitychange', () => stage.classList.toggle('is-paused', document.hidden));
  window.addEventListener('resize', () => {
    if (active && (window.innerWidth !== viewportWidth || window.innerHeight !== viewportHeight || window.devicePixelRatio !== pixelRatio)) clearVisit();
    viewportWidth = window.innerWidth; viewportHeight = window.innerHeight; pixelRatio = window.devicePixelRatio;
  }, {passive:true});
  window.addEventListener('scroll', () => {
    document.body.classList.toggle('at-hero', heroIsVisible());
    if (active && !cardsAreVisible()) clearVisit();
    const threshold = Math.max(360, Math.min(650, window.innerHeight * .75));
    scrollDistance = Math.min(threshold, scrollDistance + Math.abs(window.scrollY - lastScrollY));
    lastScrollY = window.scrollY;
    if (scrollDistance >= threshold) requestVisit();
  }, {passive:true});
  document.body.classList.toggle('at-hero', heroIsVisible());
  function setPaused(value) {
    paused = value; enabled = !preference.matches && !paused;
    if (!enabled) clearVisit(false);
  }
  return {request:requestVisit, setPaused};
}
const arlequinVisits = startParade();
function sizePortrait(image) {
  if (!image.naturalWidth || !image.naturalHeight) return;
  const article = image.closest('.passage');
  const density = Math.max(1, window.devicePixelRatio || 1);
  const sourceScale = Math.min(1,
    (Number(image.dataset.sourceWidth) || image.naturalWidth) / image.naturalWidth,
    (Number(image.dataset.sourceHeight) || image.naturalHeight) / image.naturalHeight);
  article.style.setProperty('--portrait-max-width', `${image.naturalWidth * sourceScale / density}px`);
  article.style.setProperty('--portrait-max-height', `${image.naturalHeight * sourceScale / density}px`);
}
window.addEventListener('resize', () => document.querySelectorAll('.author-portrait').forEach(sizePortrait), {passive:true});
const musicData = readJSON('music.json');
async function start() {
  const [{facets, cards: allCards, featured = [], harlequin = []}, recordings] = await Promise.all([readJSON('content.json'), musicData.catch(() => [])]);
  let kind, itemName, plural;
  let cards = [];
  const indexed = new Map(allCards.map(card => [card.id, card]));
  byId('collection-size').textContent = String(allCards.length);
  startThinkerCloud(allCards);
  const featuredCards = [...new Set(featured)].map(id => indexed.get(id)).filter(Boolean);
  const harlequinCards = [...new Set(harlequin)].map(id => indexed.get(id)).filter(Boolean);
  const entryIndex = byId('entry-index');
  const indexMenu = byId('entry-index-menu');
  const indexItems = [];
  const alphabeticalCards = [...allCards].sort((a, b) =>
    displayAuthor(a.author).localeCompare(displayAuthor(b.author), 'en', {sensitivity:'base'}) ||
    a.work.localeCompare(b.work, 'en', {sensitivity:'base'}));
  function closeIndex(restoreFocus = false) {
    indexMenu.hidden = true;
    entryIndex.setAttribute('aria-expanded', 'false');
    if (restoreFocus) entryIndex.focus({preventScroll:true});
  }
  function focusIndex(index) {
    const item = indexItems[(index + indexItems.length) % indexItems.length];
    item.focus({preventScroll:true});
    item.scrollIntoView({block:'nearest', behavior:'instant'});
  }
  function openIndex(last = false) {
    if (window.innerHeight - entryIndex.getBoundingClientRect().bottom < 200) {
      entryIndex.scrollIntoView({block:'center', behavior:'instant'});
    }
    indexMenu.hidden = false;
    sizeIndexMenu();
    entryIndex.setAttribute('aria-expanded', 'true');
    focusIndex(last ? indexItems.length - 1 : 0);
    sizeIndexMenu();
  }
  function sizeIndexMenu() {
    if (indexMenu.hidden) return;
    indexMenu.style.setProperty('--entry-menu-space', `${Math.max(120, window.innerHeight - indexMenu.getBoundingClientRect().top - 16)}px`);
  }
  window.addEventListener('resize', sizeIndexMenu, {passive:true});
  window.addEventListener('scroll', sizeIndexMenu, {passive:true});
  for (const [label, entries] of [['Featured', featuredCards], ['Full collection · A–Z', alphabeticalCards]]) {
    const group = node('div', undefined, 'entry-index-group');
    group.setAttribute('role', 'group'); group.setAttribute('aria-label', label);
    const heading = node('div', label, 'entry-index-group-label');
    heading.setAttribute('aria-hidden', 'true'); group.append(heading);
    for (const c of entries) {
      const item = node('button', undefined, 'entry-index-item');
      item.type = 'button'; item.tabIndex = -1; item.setAttribute('role', 'menuitem');
      item.append(node('span', displayAuthor(c.author), 'entry-index-author'), node('span', c.work, 'entry-index-work'));
      item.addEventListener('click', () => {
        closeIndex();
        if (cards.includes(c)) showEntry(c);
        else { history.pushState(null, '', passageURL(c)); followHash(); }
      });
      indexItems.push(item); group.append(item);
    }
    indexMenu.append(group);
  }
  entryIndex.disabled = false;
  entryIndex.addEventListener('click', () => indexMenu.hidden ? openIndex() : closeIndex(true));
  entryIndex.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault(); openIndex(event.key === 'ArrowUp');
    }
  });
  let indexSearch = '', indexSearchAt = 0;
  indexMenu.addEventListener('keydown', event => {
    const current = indexItems.indexOf(document.activeElement);
    if (event.key === 'Escape') { event.preventDefault(); closeIndex(true); }
    else if (event.key === 'Tab') closeIndex(true);
    else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      focusIndex(event.key === 'Home' ? 0 : event.key === 'End' ? indexItems.length - 1 : current + (event.key === 'ArrowDown' ? 1 : -1));
    } else if (event.key.length === 1 && event.key !== ' ' && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      const now = Date.now();
      indexSearch = (now - indexSearchAt < 700 ? indexSearch : '') + event.key.toLocaleLowerCase();
      indexSearchAt = now;
      const match = indexItems.findIndex(item => item.querySelector('.entry-index-author').textContent.toLocaleLowerCase().startsWith(indexSearch));
      if (match >= 0) focusIndex(match);
    }
  });
  const indexControl = entryIndex.closest('.entry-index');
  document.addEventListener('pointerdown', event => { if (!indexControl.contains(event.target)) closeIndex(); });
  document.addEventListener('focusin', event => { if (!indexControl.contains(event.target)) closeIndex(); });
  const selected = Object.fromEntries(facets.map(f => [f.id, new Set()]));
  const rendered = new Map();
  const inputs = [];
  const groups = [];
  const pageSize = () => ['featured', 'harlequin'].includes(kind) ? Math.max(1, cards.length) : 6;
  let currentPage = 1;
  const passageURL = c => `${kind === 'harlequin' && harlequinCards.includes(c) ? './?view=harlequin' : c.collection === 'research' ? 'research.html' : './'}#${c.id}`;
  const tagsFor = (c, id) => c.tags[id] || [];
  function matches(c, ignore) {
    return facets.every(f => f.id === ignore || !selected[f.id].size || tagsFor(c, f.id).some(t => selected[f.id].has(t)));
  }
  function writeURL(hash = '', replace = false) {
    const url = new URL(location.href);
    url.search = '';
    if (['featured', 'harlequin'].includes(kind)) url.searchParams.set('view', kind);
    else if (kind === 'passages' && featuredCards.length) url.searchParams.set('view', 'passages');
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
    arlequinVisits.request();
  }
  const filterCards = () => kind === 'featured' ? allCards.filter(c => c.collection === 'passages') : cards;
  function changedFilters() {
    if (kind === 'featured') {
      const openFacets = [...document.querySelectorAll('#facets details')].map(detail => detail.open);
      const focused = document.activeElement;
      const focusFacet = focused?.dataset.facet, focusTerm = focused?.value;
      renderCollection('passages');
      [...document.querySelectorAll('#facets details')].forEach((detail, index) => { detail.open = openFacets[index]; });
      inputs.find(({facet, term}) => facet === focusFacet && term === focusTerm)?.input.focus({preventScroll:true});
    }
    currentPage = 1; apply(); writeURL(); arlequinVisits.request();
  }
  function clear() { Object.values(selected).forEach(values => values.clear()); changedFilters(); }
  function filter(facet, term) {
    selected[facet].add(term); changedFilters(); readingTop();
  }
  function goToPage(page) {
    currentPage = page; apply(); writeURL(); readingTop();
  }
  function showEntry(c, updateURL = true) {
    if (!matches(c)) Object.values(selected).forEach(values => values.clear());
    currentPage = Math.floor(cards.filter(c => matches(c)).indexOf(c) / pageSize()) + 1;
    apply();
    if (updateURL) writeURL(c.id);
    const element = rendered.get(c.id);
    element.focus({preventScroll:true});
    element.scrollIntoView({behavior:updateURL ? motion() : 'instant', block:'start'});
    if (updateURL) arlequinVisits.request();
  }
  function pagination(total) {
    const pages = Math.ceil(total / pageSize());
    for (const id of ['pages-bottom']) {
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
  function apply() {
    const active = cards.filter(c => matches(c));
    const total = active.length;
    const size = pageSize();
    currentPage = Math.max(1, Math.min(currentPage, Math.ceil(total / size) || 1));
    const offset = (currentPage - 1) * size;
    const visible = new Set(active.slice(offset, offset + size).map(c => c.id));
    let visibleIndex = 0;
    for (const c of cards) {
      const article = rendered.get(c.id);
      article.hidden = !visible.has(c.id);
      article.classList.toggle('featured', !article.hidden && visibleIndex++ % 2 === 0);
    }
    byId('count').textContent = kind === 'featured' ? `${total} ${total === 1 ? itemName : plural}` : total ? `${offset + 1}–${Math.min(offset + size, total)} of ${total} ${total === 1 ? itemName : plural}` : `0 ${plural}`;
    pagination(total);
    byId('empty').hidden = total > 0;
    byId('active-filters').replaceChildren();
    for (const {input, number, label, facet, term} of inputs) {
      const count = filterCards().filter(c => matches(c, facet) && tagsFor(c, facet).includes(term)).length;
      input.checked = selected[facet].has(term);
      input.disabled = count === 0 && !input.checked;
      number.textContent = count;
      input.setAttribute('aria-label', `${label}, ${count} ${kind === 'featured' ? (count === 1 ? 'passage' : 'passages') : (count === 1 ? itemName : plural)}`);
      if (input.checked) byId('active-filters').append(button(`${label} ×`, 'selected-filter', () => { selected[facet].delete(term); changedFilters(); }));
    }
    for (const {heading, members} of groups) heading.hidden = !members.some(c => visible.has(c.id));
  }
  function renderFacets() {
  for (const f of facets) {
    if (f.id === 'thread') continue; // Harlequin has its own collection tab.
    const detail = node('details', undefined, 'facet');
    // On the studies page, places are where each study was done (Lindsey, 2 December).
    const onStudies = document.body.dataset.collection === 'research';
    detail.append(node('summary', onStudies && f.id === 'geography' ? 'Where studied' : onStudies && f.id === 'gender' ? 'Lead author’s gender' : f.label));
    const options = node('div', undefined, 'facet-options');
    for (const [term, label] of Object.entries(f.terms)) {
      if (!filterCards().some(c => tagsFor(c, f.id).includes(term))) continue;
      const row = node('label', undefined, 'facet-option');
      const input = node('input'); input.type = 'checkbox'; input.dataset.facet = f.id; input.value = term;
      const number = node('span', '', 'number'); number.setAttribute('aria-hidden', 'true');
      input.addEventListener('change', () => { input.checked ? selected[f.id].add(term) : selected[f.id].delete(term); changedFilters(); });
      row.append(input, node('span', label, 'label'), number); options.append(row);
      inputs.push({input, number, label, facet:f.id, term});
    }
    if (!options.children.length) continue; // e.g. Methods appears only where studies are shown
    detail.append(options); byId('facets').append(detail);
  }
  }
  function render(c, featured) {
    const article = node('article', undefined, `passage${featured ? ' featured' : ''}`);
    article.id = c.id; article.tabIndex = -1;
    if (c.portrait?.src) {
      const portrait = node('img', undefined, 'author-portrait');
      if (c.portrait.source_width) portrait.dataset.sourceWidth = c.portrait.source_width;
      if (c.portrait.source_height) portrait.dataset.sourceHeight = c.portrait.source_height;
      if (c.portrait.kind && c.portrait.kind !== 'portrait') portrait.classList.add('entry-art', c.portrait.kind);
      portrait.addEventListener('load', () => sizePortrait(portrait));
      portrait.src = c.portrait.src; portrait.alt = c.portrait.alt || `Portrait of ${c.author}`;
      portrait.loading = 'lazy'; portrait.decoding = 'async';
      portrait.style.setProperty('--portrait-turn', `${[-3, 2, -1, 4][allCards.indexOf(c) % 4]}deg`);
      if (c.collection === 'research') {
        const sourceLink = link('', c.url); sourceLink.className = 'study-source-link';
        sourceLink.setAttribute('aria-label', `Read the study by ${c.author}`);
        sourceLink.append(portrait); article.append(sourceLink);
      } else article.append(portrait);
    }
    const head = node('div', undefined, 'card-head');
    const heading = node('div'); heading.append(node('h2', displayAuthor(c.author)));
    heading.append(node('p', `${c.country} · ${c.date}`, 'author-connections'));
    head.append(heading); article.append(head);
    const excerpts = c.quote_parts || [{text:c.quote}];
    for (const excerpt of excerpts) {
      if (excerpt.label) article.append(node('p', excerpt.label, 'quote-attribution'));
      const quote = node('blockquote', undefined, 'quote');
      quote.cite = c.url;
      quote.append(node('p', c.quote_verbatim ? excerpt.text : `“${excerpt.text}”`));
      article.append(quote);
    }
    if (c.translation) article.append(node('p', c.translation, 'translation'));
    article.append(node('p', c.context, 'context'));
    const tags = node('div', undefined, 'card-tags'); tags.setAttribute('aria-label', 'Browse related passages');
    for (const f of facets.filter(f => f.id !== 'thread')) for (const term of tagsFor(c, f.id)) {
      const b = button(f.terms[term], 'tag', () => filter(f.id, term)); b.setAttribute('aria-label', `Filter by ${f.terms[term]}`); tags.append(b);
    }
    article.append(tags);
    const actions = node('div', undefined, 'card-actions');
    actions.append(button('Link to this entry', 'permalink', async () => {
      const url = new URL(passageURL(c), location.href); history.replaceState(null, '', url);
      try { await navigator.clipboard.writeText(url.href); toast('Entry link copied'); }
      catch { toast('Entry link is in the address bar'); }
    }));
    if (c.track) actions.append(button('Listen', 'permalink', () => openTrack(c.track)));
    article.append(actions);
    const source = node('details', undefined, 'source-note'); source.append(node('summary', 'Sources'));
    const citation = node('p'); citation.append(node('cite', c.work), document.createTextNode(`. ${c.citation}`)); source.append(citation);
    if (c.collection === 'research' && c.lead_institution) source.append(node('p', `Lead author’s institution at publication: ${c.lead_institution}`));
    const background = node('p'); background.append(link('Explore further', c.background_url || c.url)); source.append(background);
    article.append(source);
    rendered.set(c.id, article); return article;
  }
  function renderMediaCredits() {
    const disclosure = byId('media-credits');
    const credits = byId('media-credit-list');
    const portraits = new Map();
    for (const c of allCards) {
      if (!c.portrait?.src) continue;
      const key = c.portrait.source_url || c.portrait.src;
      if (!portraits.has(key)) portraits.set(key, {portrait:c.portrait, names:new Set()});
      portraits.get(key).names.add(c.author);
    }
    const uniqueRecordings = [...new Map(recordings.map(recording => [recording.url || recording.video || recording.id, recording])).values()];
    const addLicense = (paragraph, media) => {
      if (!media.license) return;
      paragraph.append(document.createTextNode(' · '));
      paragraph.append(media.license_url ? link(media.license, media.license_url) : document.createTextNode(media.license));
    };
    // Recorded provenance for the existing blog engraving and SMA cutouts; see README.
    const artwork = [
      ['Opening engraving', 'Gabriel Huquier after Claude Gillot · Bibliothèque nationale de France · Public domain. Unmodified.'],
      ['Derby porcelain, front and profile', 'Metropolitan Museum of Art · CC0.'],
      ['Hero', 'Derby Porcelain Manufactory, Bust of Harlequin, ca. 1770s, with the background removed. Metropolitan Museum of Art · CC0.'],
      ['Frightened Harlequin', 'Meissen · Metropolitan Museum of Art · CC0.'],
      ['Arlequin illustration', 'Maurice Sand, 1860 · Public domain.'],
      ['Tristano Martinelli', 'Seventeenth-century costume image · Public domain.'],
      ['Fossard-type woodcut', 'Late sixteenth century · Public domain.'],
      ['Michel Fokine', 'Photographed by Atelier Jaeger, 1914 · Public domain.'],
      ['Harlequin puppet', 'Eighteenth century · Cooper Hewitt · Public domain.'],
      ['Head of Harlequin', 'Caylus after Watteau · Rijksmuseum, RP-P-OB-42.545 · CC0.']
    ];
    credits.append(node('h3', 'Artwork'));
    for (const [title, attribution] of artwork) {
      const credit = node('p');
      credit.append(node('strong', title), document.createTextNode(` · ${attribution}`));
      credits.append(credit);
    }
    credits.append(node('p', 'Parade cutouts: backgrounds removed, some with AI assistance.'));
    if (portraits.size) {
      credits.append(node('h3', 'Entry images'));
      credits.append(node('p', 'Portrait cutouts use AI-assisted background removal. Book covers and article pages are reproduced as previews. Sources and image rights are linked below.'));
      for (const {portrait, names} of portraits.values()) {
        const credit = node('p');
        credit.append(node('strong', [...names].join(', ')), document.createTextNode(' · '));
        credit.append(link(portrait.credit || 'Source', portrait.source_url || portrait.src));
        addLicense(credit, portrait);
        for (const extra of portrait.additional_sources || []) {
          credit.append(document.createTextNode(' · '), link(extra.label, extra.url));
        }
        if (portrait.modified) credit.append(document.createTextNode(' · background removed'));
        credits.append(credit);
      }
    }
    if (uniqueRecordings.length) {
      credits.append(node('h3', 'Recordings'));
      for (const recording of uniqueRecordings) {
        const credit = node('p');
        credit.append(link(recording.title, recording.url), document.createTextNode(` · ${recording.artist}. ${recording.credit || ''}`));
        addLicense(credit, recording);
        credits.append(credit);
      }
    }
    disclosure.hidden = false;
  }
  renderMediaCredits();
  function renderCollection(nextKind) {
    kind = nextKind;
    itemName = kind === 'research' ? 'study' : kind === 'featured' ? 'featured entry' : 'passage';
    plural = kind === 'research' ? 'studies' : kind === 'featured' ? 'featured entries' : 'passages';
    // Cross-listed machine and AI writings keep their home and entry links on Passages.
    const onPage = card => card.collection === kind || (card.also_in || []).includes(kind);
    cards = kind === 'featured' ? [...featuredCards] : kind === 'harlequin' ? [...harlequinCards] : allCards.filter(onPage);
    rendered.clear(); inputs.length = 0; groups.length = 0;
    byId('cards').replaceChildren(); byId('facets').replaceChildren();
    document.body.dataset.collection = kind;
    renderFacets();
    document.title = `${kind === 'research' ? 'AI-related studies · ' : kind === 'harlequin' ? 'Harlequin · ' : ''}The Familiarity Paradox · Lindsey DeWitt Prat`;
    document.querySelector('#collection > h2').textContent = kind === 'research' ? 'AI-related studies' : kind === 'featured' ? 'Featured entries' : kind === 'harlequin' ? 'Harlequin' : 'The passages';
    document.querySelector('.skip').textContent = kind === 'research' ? 'Skip to studies' : kind === 'featured' ? 'Skip to featured entries' : kind === 'harlequin' ? 'Skip to Harlequin' : 'Skip to passages';
  const studyGroup = c => c.research_kind === 'ai' ? 0 : c.collection !== 'research' ? 1 : 2;
  if (kind === 'research') cards.sort((a,b) => studyGroup(a) - studyGroup(b) || (studyGroup(a) === 1 ? parseInt(a.date) - parseInt(b.date) : 0));
  const subsets = kind === 'research' ? [['AI studies', cards.filter(c => c.research_kind === 'ai')], ['Writing on machines and AI', cards.filter(c => c.collection !== 'research')], ['Related research', cards.filter(c => c.collection === 'research' && c.research_kind !== 'ai')]] : [[null,cards]];
  for (const [title,members] of subsets) {
    if (title) { const heading = node('h2', title, 'study-group'); byId('cards').append(heading); groups.push({heading,members}); }
    for (const c of members) byId('cards').append(render(c, c === cards[0]));
  }
  for (const a of document.querySelectorAll('[data-collection-link]')) {
    const isFeatured = a.dataset.collectionLink === 'featured';
    a.hidden = isFeatured && !featuredCards.length;
    a.querySelector('span').textContent = isFeatured ? featuredCards.length : a.dataset.collectionLink === 'harlequin' ? harlequinCards.length : allCards.filter(c => c.collection === a.dataset.collectionLink || (c.also_in || []).includes(a.dataset.collectionLink)).length;
    if (a.dataset.collectionLink === kind) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  byId('reset').textContent = `Show all ${plural}`;
  if (kind === 'research') {
    byId('collection').setAttribute('aria-label','AI-related studies');
  } else if (kind === 'featured') {
    byId('collection').setAttribute('aria-label','Featured entries');
  } else if (kind === 'harlequin') {
    byId('collection').setAttribute('aria-label','Harlequin');
  } else {
    byId('collection').setAttribute('aria-label','Passages');
  }
  }
  byId('reset').addEventListener('click', clear);
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target.closest('a');
    if (!anchor || anchor.target === '_blank') return;
    const url = new URL(anchor.href, location.href);
    const base = new URL('./', location.href).pathname;
    const collectionPath = [base, `${base}index.html`, `${base}research.html`].includes(url.pathname);
    if (url.origin !== location.origin || !collectionPath) return;
    if (anchor.matches('.hero-start, .skip, .browse-shortcut')) {
      event.preventDefault();
      history.pushState(null, '', url);
      if (url.hash === '#browse') byId('browse').scrollIntoView({behavior:motion(), block:'start'});
      else readingTop();
      return;
    }
    const c = indexed.get(url.hash.slice(1));
    if (c) {
      event.preventDefault();
      if (cards.includes(c)) showEntry(c);
      else { history.pushState(null, '', passageURL(c)); followHash(); }
    } else if (anchor.matches('[data-collection-link], .topnote')) {
      event.preventDefault();
      history.pushState(null, '', url); followHash();
      if (anchor.matches('.topnote')) window.scrollTo({top:0, behavior:motion()});
      else readingTop();
    }
  });
  let followedHash = false;
  function followHash() {
    const target = indexed.get(location.hash.slice(1));
    const params = new URL(location.href).searchParams;
    const isResearch = location.pathname.endsWith('/research.html');
    const isBrowsing = params.has('page') || facets.some(f => params.has(f.id));
    const wantsFeatured = featuredCards.length && !isResearch && !facets.some(f => params.has(f.id)) && (params.get('view') === 'featured' || (!params.has('view') && !isBrowsing && !target));
    const wantsHarlequin = params.get('view') === 'harlequin' || params.get('thread') === 'arlequin';
    const nextKind = wantsHarlequin && (!target || harlequinCards.includes(target)) ? 'harlequin' : wantsFeatured && (!target || featuredCards.includes(target)) ? 'featured' : target?.collection || (isResearch ? 'research' : 'passages');
    if (nextKind !== kind) renderCollection(nextKind);
    for (const f of facets) selected[f.id] = new Set((params.get(f.id) || '').split(',').filter(term => term in f.terms));
    if (wantsHarlequin) selected.thread.clear(); // Keep earlier Arlequin filter links working.
    const page = Number(params.get('page'));
    currentPage = Number.isSafeInteger(page) && page > 0 ? page : 1;
    apply();
    if (followedHash) arlequinVisits.request();
    followedHash = true;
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
let musicOpener = null;
function toggleMusic(open) {
  const wasHidden = byId('listening').hidden;
  if (open && wasHidden) musicOpener = document.activeElement;
  byId('listening').hidden = !open;
  byId('music-toggle').setAttribute('aria-expanded', String(open));
  document.querySelectorAll('.listen-inline').forEach(button => button.setAttribute('aria-expanded', String(open)));
  byId('music-toggle').textContent = open ? '♫ Minimize' : (loadedTrack ? '♫ Music' : '♫ Listen');
  if (open && wasHidden) byId('track').focus({preventScroll:true});
  if (!open) (musicOpener?.isConnected && musicOpener !== document.body ? musicOpener : byId('music-toggle')).focus({preventScroll:true});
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
document.querySelectorAll('.listen-inline').forEach(button => button.addEventListener('click', () => toggleMusic(byId('listening').hidden)));
byId('stop-music').addEventListener('click', () => { stopPlayer(); toggleMusic(false); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !byId('listening').hidden) toggleMusic(false); });
start().catch(error => { console.error(error); byId('count').classList.remove('screen-reader'); byId('count').textContent = 'The collection could not load. Please refresh the page.'; });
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

document.querySelectorAll('a[href]').forEach(describeOutsideLink);

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const numberObserver = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      byId('collection-size').classList.add('number-arrived');
      numberObserver.disconnect();
    }
  }, {threshold:.5});
  numberObserver.observe(byId('collection-size'));
}

// Center the hero bust in the open space to the right of the title and opening sentence (Lindsey, 2 December).
// The still bust’s leftmost opaque point in 40 horizontal bands, as a share of the image width (assets/arlequin-front.png).
const HERO_LEFT_EDGE = [1, 1, 1, 1, .556, .398, .327, .296, .273, .256, .245, .234, .223, .205, .2, .2, .22, .27, .297, .229,
  .185, .176, .173, .165, .162, .162, .167, .181, .203, .22, .235, .245, .254, .266, .275, .282, .286, .288, .298, .316];
const HERO_RIGHT = .786; // rightmost opaque point of the bust
function alignHeroFigure() {
  const image = document.querySelector('.hero-animation');
  const title = byId('page-title');
  if (!image || !title) return;
  if (window.innerWidth <= 520) { image.style.removeProperty('left'); image.style.removeProperty('right'); return; }
  const frame = image.closest('.hero-figure').getBoundingClientRect();
  const width = image.getBoundingClientRect().width;
  // Measure the set text itself; the title lines are blocks as wide as the window.
  const textRight = element => {
    const range = document.createRange(); range.selectNodeContents(element);
    return Math.max(0, ...[...range.getClientRects()].map(rect => rect.right));
  };
  const preludeEl = document.querySelector('.hero-prelude');
  // The sentence's text only; the decorative arrow after it points into the open space.
  const preludeRight = () => {
    const arrow = preludeEl.querySelector('.arlequin-arrow'); const range = document.createRange();
    range.selectNodeContents(preludeEl); if (arrow) range.setEndBefore(arrow);
    return Math.max(0, ...[...range.getClientRects()].map(rect => rect.right));
  };
  const contentRight = Math.max(...[...title.children].map(textRight), preludeEl ? preludeRight() : 0);
  const frameRight = window.innerWidth - parseFloat(getComputedStyle(document.querySelector('.topbar')).paddingRight);
  // The porcelain sits slightly left of center within the image.
  const target = (contentRight + frameRight) / 2;
  let left = target - frame.left - width * .474;
  // On smaller screens, nudge right only as far as needed to keep the bust clear of the opening sentence.
  // HERO_LEFT_EDGE is the bust's leftmost opaque point in 40 horizontal bands, taken across every animation frame.
  const prelude = document.querySelector('.hero-prelude');
  if (prelude) {
    const imageBox = image.getBoundingClientRect();
    const words = document.createRange(); words.selectNodeContents(prelude);
    const arrowEl = prelude.querySelector('.arlequin-arrow'); if (arrowEl) words.setEndBefore(arrowEl);
    const sentence = words.getBoundingClientRect();
    const band = y => Math.min(39, Math.max(0, Math.floor((y - imageBox.top) / imageBox.height * 40)));
    let edge = 1;
    for (let b = band(sentence.top); b <= band(sentence.bottom); b += 1) edge = Math.min(edge, HERO_LEFT_EDGE[b]);
    left = Math.max(left, sentence.right - frame.left + 28 - width * edge);
  }
  // Keep clear room between the bust and the museum caption on the right edge (Lindsey, 2 December).
  const caption = image.closest('.hero-figure').querySelector('figcaption');
  if (caption && getComputedStyle(caption).display !== 'none') {
    left = Math.min(left, caption.getBoundingClientRect().left - frame.left - 80 - width * HERO_RIGHT);
  }
  image.style.left = `${left}px`;
  image.style.right = 'auto';
}
alignHeroFigure();
document.fonts.ready.then(alignHeroFigure);
document.querySelector('.hero-animation')?.addEventListener('load', alignHeroFigure);
window.addEventListener('resize', alignHeroFigure, {passive:true});

// One quiet footer control stops every animation: the hero bust, the parade, and the name band.
(function setupMotionToggle() {
  const toggle = byId('motion-toggle');
  if (!toggle) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  try { paused = localStorage.getItem('familiarity-motion') === 'paused'; } catch (error) { /* storage unavailable */ }
  const apply = () => {
    document.documentElement.classList.toggle('motion-paused', paused);
    toggle.hidden = reduce.matches;
    toggle.textContent = paused ? 'Play motion' : 'Pause motion';
    arlequinVisits.setPaused(paused);
  };
  toggle.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem('familiarity-motion', paused ? 'paused' : 'playing'); } catch (error) { /* storage unavailable */ }
    apply();
  });
  reduce.addEventListener('change', apply);
  apply();
})();
