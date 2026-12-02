(() => {
  const header = document.querySelector('.site-head');
  if (!header) return;
  const update = () => document.documentElement.style.setProperty('--site-header-height', `${Math.ceil(header.getBoundingClientRect().height)}px`);
  update();
  new ResizeObserver(update).observe(header);
  document.querySelectorAll('a.to-top[href="#top"]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    window.scrollTo({top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }));
})();
