(() => {
  const menu = document.querySelector('.jump');
  const intro = document.querySelector('.intro-note');
  const stories = Array.from(menu.querySelectorAll('a:not([href="#top"])'), link => ({
    link, section: document.getElementById(link.hash.slice(1))
  }));
  let selected;
  let queued = false;

  function update() {
    queued = false;
    const line = Math.min(240, innerHeight * 0.3);
    const hide = intro.getBoundingClientRect().top > 0;
    if (menu.hidden !== hide) menu.hidden = hide;
    let current;
    for (const { link, section } of stories) {
      if (section.getBoundingClientRect().top > line) break;
      current = link;
    }
    if (current === selected) return;
    selected?.removeAttribute('aria-current');
    current?.setAttribute('aria-current', 'location');
    selected = current;
  }

  function schedule() {
    if (!queued) requestAnimationFrame(update);
    queued = true;
  }
  window.addEventListener('scroll', schedule, { passive:true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  intro.addEventListener('toggle', schedule);
  document.fonts.ready.then(schedule);
  update();
})();
