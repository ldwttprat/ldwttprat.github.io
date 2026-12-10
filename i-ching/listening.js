/* User-started media, with the same minimize/stop behavior as Benzaiten. */
(() => {
  const tracks = [
    {id:'joxz1-FPs5k', start:51, end:402, title:'Music of Changes · I'},
    {id:'joxz1-FPs5k', start:402, end:1972, title:'Music of Changes · II'},
    {id:'joxz1-FPs5k', start:1972, end:2823, title:'Music of Changes · III'},
    {id:'joxz1-FPs5k', start:2823, end:0, title:'Music of Changes · IV'},
    {id:'xb7Wc4BeDtU', title:'John Lai · I Ching Oracle', lecture:true}
  ];
  const panel = document.getElementById('listening-panel');
  const toggleButton = document.querySelector('.listen-toggle');
  const select = document.getElementById('listening-track');
  const cover = panel.querySelector('.listening-cover');
  const embed = panel.querySelector('.listening-embed');
  const previous = panel.querySelector('.listening-previous');
  const next = panel.querySelector('.listening-next');
  const context = panel.querySelector('.listening-context');
  const credit = panel.querySelector('.listening-credit');
  const external = panel.querySelector('.listening-external');
  const count = panel.querySelector('.listening-count');
  let playing = false;
  let returnTo = toggleButton;

  function describe() {
    const index = select.selectedIndex;
    const track = tracks[index];
    count.textContent = `${index + 1} / ${tracks.length}`;
    previous.disabled = index === 0;
    next.disabled = index === tracks.length - 1;
    cover.querySelector('img').src = `https://i.ytimg.com/vi/${track.id}/hqdefault.jpg`;
    cover.setAttribute('aria-label', `Play ${track.title}`);
    credit.textContent = track.lecture ? 'John Lai 黎子鵬 · Bodleian Libraries · 2025' : 'John Cage · Ian Pace, piano · Oxford, 2016';
    context.textContent = track.lecture
      ? 'The lecture behind our branching diagram. Lai traces the patterns from one to sixty-four and demonstrates a consultation with yarrow stalks.'
      : 'Cage used I Ching chance operations to choose sounds, silences, durations, and dynamics. The pianist follows the resulting score. These are the four parts of Music of Changes (1951).';
    external.href = `https://www.youtube.com/watch?v=${track.id}${track.start ? `&t=${track.start}s` : ''}`;
    external.textContent = track.lecture ? 'Watch on YouTube ↗' : 'Listen on YouTube ↗';
    return track;
  }
  function load() {
    const track = describe();
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube.com/embed/${track.id}?rel=0&autoplay=1${track.start ? `&start=${track.start}` : ''}${track.end ? `&end=${track.end}` : ''}`;
    frame.title = track.lecture ? track.title : `${track.title} · John Cage · Ian Pace, piano`;
    frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    embed.replaceChildren(frame);
    cover.hidden = true;
    playing = true;
    toggleButton.classList.add('playing');
  }
  function toggle(open, opener = toggleButton) {
    if (open) returnTo = opener;
    panel.hidden = !open;
    toggleButton.setAttribute('aria-expanded', String(open));
    toggleButton.textContent = open ? '♫ Minimize' : playing ? '♫ Player' : '♫ Listen';
    if (open) select.focus({preventScroll:true});
    else returnTo.focus({preventScroll:true});
  }
  function change() { describe(); if (playing) load(); }
  select.addEventListener('change', change);
  previous.addEventListener('click', () => { if (select.selectedIndex > 0) {select.selectedIndex--; change();} });
  next.addEventListener('click', () => { if (select.selectedIndex < tracks.length - 1) {select.selectedIndex++; change();} });
  cover.addEventListener('click', load);
  toggleButton.addEventListener('click', () => toggle(panel.hidden));
  panel.querySelector('.listening-minimize').addEventListener('click', () => toggle(false));
  panel.querySelector('.listening-stop').addEventListener('click', () => {
    embed.replaceChildren();
    playing = false;
    cover.hidden = false;
    toggleButton.classList.remove('playing');
    toggle(false);
  });
  document.querySelectorAll('.open-listening').forEach(button => button.addEventListener('click', () => {
    if (button.dataset.track) {select.selectedIndex = Number(button.dataset.track); change();}
    toggle(true, button);
  }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) toggle(false);
  });
  describe();
})();
