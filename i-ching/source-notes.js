/* Keep citations beside the passage, with a round trip to the bibliography. */
(() => {
  const sources = new Map([...document.querySelectorAll('.source-list > li[id]')]
    .map(item => [item.id, {item, citation: item.innerHTML}]));
  const note = document.createElement('aside');
  note.id = 'source-note';
  note.className = 'source-note';
  note.hidden = true;
  note.setAttribute('role', 'dialog');
  note.setAttribute('aria-modal', 'false');
  note.setAttribute('aria-labelledby', 'source-note-title');
  note.innerHTML = '<div class="source-note-head"><strong id="source-note-title"></strong><button type="button" aria-label="Close source note">Close</button></div><div id="source-note-citation"></div><a class="source-note-full" href="#sources">Full reference ↓</a>';
  document.body.append(note);
  const title = note.querySelector('strong');
  const citation = note.querySelector('#source-note-citation');
  const full = note.querySelector('.source-note-full');
  const closeButton = note.querySelector('button');
  let active = null, pinned = false, timer, serial = 0, restoringFocus = false;

  function prepare(ref) {
    if (!sources.has(ref.hash.slice(1))) return;
    if (!ref.id) ref.id = `note-ref-${++serial}`;
    ref.setAttribute('aria-haspopup', 'dialog');
    ref.setAttribute('aria-controls', note.id);
    if (!ref.hasAttribute('aria-expanded')) ref.setAttribute('aria-expanded', 'false');
  }
  function prepareAll() { document.querySelectorAll('a.ref').forEach(prepare); }
  prepareAll();
  // Hexagram readings insert their own citations when the selected pattern changes.
  new MutationObserver(prepareAll).observe(document.querySelector('main'), {childList:true, subtree:true});

  function focusPassage(ref) {
    restoringFocus = true;
    ref.focus({preventScroll:true});
    restoringFocus = false;
  }
  function close(restore = false) {
    clearTimeout(timer);
    const previous = active;
    if (previous) {
      previous.setAttribute('aria-expanded', 'false');
      previous.removeAttribute('aria-describedby');
    }
    active = null;
    pinned = false;
    note.hidden = true;
    if (restore && previous) focusPassage(previous);
  }
  function position() {
    if (!active) return;
    const rect = active.getBoundingClientRect();
    const margin = 12;
    const width = document.documentElement.clientWidth;
    note.style.width = `${Math.min(410, width - margin * 2)}px`;
    note.style.maxHeight = `${innerHeight - margin * 2}px`;
    note.style.left = `${Math.max(margin, Math.min(rect.left, width - note.offsetWidth - margin))}px`;
    const below = rect.bottom + 8;
    const top = below + note.offsetHeight <= innerHeight - margin
      ? below : Math.max(margin, rect.top - note.offsetHeight - 8);
    note.style.top = `${top}px`;
  }
  function show(ref, pin = false) {
    if (restoringFocus || (pinned && !pin)) return;
    const source = sources.get(ref.hash.slice(1));
    if (!source) return;
    clearTimeout(timer);
    if (active !== ref) close();
    active = ref;
    pinned = pin;
    prepare(ref);
    title.textContent = `Source ${ref.textContent.trim()}`;
    citation.innerHTML = source.citation;
    full.href = ref.hash;
    note.hidden = false;
    ref.setAttribute('aria-expanded', 'true');
    ref.setAttribute('aria-describedby', citation.id);
    position();
  }
  function laterClose() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!pinned && !note.matches(':hover') && !note.contains(document.activeElement)
          && document.activeElement !== active) close();
    }, 200);
  }
  function scrollTo(element) {
    element.scrollIntoView({block:'center', behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }
  function revealSource(hash, from) {
    const source = sources.get(hash.slice(1));
    if (!source) return;
    const item = source.item;
    item.closest('details').open = true;
    if (from) {
      let back = item.querySelector('.source-return');
      if (!back) {
        back = document.createElement('a');
        back.className = 'source-return';
        back.textContent = '↑ Back to passage';
        item.append(back);
      }
      back.href = `#${from.id}`;
      back.onclick = event => {
        event.preventDefault();
        history.pushState(null, '', back.hash);
        close();
        scrollTo(from);
        focusPassage(from);
      };
    }
    requestAnimationFrame(() => {
      item.tabIndex = -1;
      item.focus({preventScroll:true});
      scrollTo(item);
    });
  }

  document.addEventListener('pointerover', event => {
    const ref = event.target.closest('a.ref');
    if (ref && event.pointerType === 'mouse') show(ref);
  });
  document.addEventListener('pointerout', event => {
    if (event.target.closest('a.ref')) laterClose();
  });
  note.addEventListener('pointerenter', () => clearTimeout(timer));
  note.addEventListener('pointerleave', laterClose);
  document.addEventListener('focusin', event => {
    const ref = event.target.closest('a.ref');
    if (ref) show(ref);
    else if (!note.contains(event.target)) close();
  });
  document.addEventListener('click', event => {
    const ref = event.target.closest('a.ref');
    if (!ref || !sources.has(ref.hash.slice(1)) || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(ref, true);
    closeButton.focus({preventScroll:true});
  });
  full.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const from = active;
    const hash = full.hash;
    close();
    history.pushState(null, '', hash);
    revealSource(hash, from);
  });
  closeButton.addEventListener('click', () => close(true));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && active) {
      event.preventDefault();
      close(true);
    }
  });
  document.addEventListener('pointerdown', event => {
    if (!event.target.closest('a.ref') && !note.contains(event.target)) close();
  });
  window.addEventListener('scroll', () => {
    if (!active) return;
    const rect = active.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > innerHeight) close();
    else position();
  }, {passive:true});
  window.addEventListener('resize', position);
  window.addEventListener('hashchange', () => { close(); revealSource(location.hash); });
  revealSource(location.hash);
})();
