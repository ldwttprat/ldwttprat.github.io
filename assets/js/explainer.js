// Shared historical trails and short, touch- and keyboard-accessible definitions.
document.querySelectorAll('.timeline').forEach(timeline => {
  const controls = timeline.nextElementSibling;
  if (!controls?.classList.contains('timeline-controls')) return;
  const earlier = controls.querySelector('[data-history-step="-1"]');
  const later = controls.querySelector('[data-history-step="1"]');
  const position = controls.querySelector('.timeline-position');
  const cards = [...timeline.querySelectorAll('article')];
  function update() {
    const maximum = timeline.scrollWidth - timeline.clientWidth;
    earlier.disabled = timeline.scrollLeft <= 2;
    later.disabled = timeline.scrollLeft >= maximum - 2;
    const left = timeline.getBoundingClientRect().left;
    const right = left + timeline.clientWidth;
    const visible = cards.map((card, i) => ({i, r:card.getBoundingClientRect()})).filter(({r}) => r.right > left + 10 && r.left < right - 10);
    if (visible.length) position.textContent = `${visible[0].i + 1}–${visible.at(-1).i + 1} of ${cards.length}`;
  }
  controls.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
    const stride = cards[1].offsetLeft - cards[0].offsetLeft;
    timeline.scrollBy({left:Number(button.dataset.historyStep) * stride, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }));
  timeline.addEventListener('keydown', event => {
    if (event.target !== timeline) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      (event.key === 'ArrowRight' ? later : earlier).click();
    }
  });
  timeline.addEventListener('scroll', update, {passive:true});
  window.addEventListener('resize', update);
  update();
});
const terms = [...document.querySelectorAll('button.term')];
if (terms.length) {
  const tip = document.createElement('div');
  tip.className = 'term-tooltip'; tip.id = 'term-definition'; tip.role = 'tooltip'; tip.hidden = true;
  document.body.append(tip);
  let active = null;
  let pinned = false;
  function close() {
    active?.removeAttribute('aria-describedby');
    active = null; pinned = false; tip.hidden = true;
  }
  function show(button) {
    active?.removeAttribute('aria-describedby'); active = button;
    tip.textContent = button.dataset.definition; tip.hidden = false;
    button.setAttribute('aria-describedby', tip.id);
    const r = button.getBoundingClientRect();
    tip.style.left = `${Math.max(12, Math.min(r.left, innerWidth - tip.offsetWidth - 12))}px`;
    tip.style.top = `${r.bottom + tip.offsetHeight + 10 < innerHeight ? r.bottom + 8 : Math.max(12, r.top - tip.offsetHeight - 8)}px`;
  }
  terms.forEach(button => {
    button.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { pinned = false; show(button); } });
    button.addEventListener('pointerleave', () => { if (!pinned && document.activeElement !== button) close(); });
    button.addEventListener('focus', () => show(button));
    button.addEventListener('blur', close);
    button.addEventListener('click', () => { if (active === button && pinned) close(); else { show(button); pinned = true; } });
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
  document.addEventListener('pointerdown', event => { if (!event.target.closest('.term') && !tip.contains(event.target)) close(); });
  window.addEventListener('scroll', close, {passive:true});
  window.addEventListener('resize', close);
}
