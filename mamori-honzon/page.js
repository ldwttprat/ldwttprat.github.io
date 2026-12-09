const guardians = JSON.parse(document.getElementById('guardian-data').textContent);
const animalButtons = [...document.querySelectorAll('.animal')];
const petals = [...document.querySelectorAll('[data-petal]')];

function showGuardian(index, animal) {
  const guardian = guardians[index];
  document.getElementById('guardian-animals').textContent = guardian.animals.join(' / ');
  document.getElementById('guardian-name').textContent = guardian.name;
  document.getElementById('guardian-jp').textContent = guardian.jp;
  const kind = document.getElementById('guardian-kind');
  kind.textContent = `${guardian.kind} · ${guardian.direction} `;
  const trigram = document.createElement('span');
  trigram.setAttribute('aria-hidden', 'true');
  trigram.textContent = guardian.trigram;
  kind.append(trigram);
  document.getElementById('guardian-image').setAttribute('viewBox', guardian.crop.join(' '));
  document.getElementById('guardian-image-title').textContent = `${guardian.name} with ${guardian.animals.join(' and ').toLowerCase()}, detail of the 1886 woodblock print`;
  document.getElementById('guardian-text').textContent = guardian.detail;
  animalButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.animal === animal)));
  petals.forEach(petal => petal.classList.toggle('selected', Number(petal.dataset.petal) === index));
}
animalButtons.forEach(button => button.addEventListener('click', () => showGuardian(Number(button.dataset.guardian), button.dataset.animal)));
showGuardian(7, 'Dog');

const dialog = document.getElementById('image-dialog');
const zoomImage = document.getElementById('zoom-image');
let lastOpener;
document.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click', () => {
  lastOpener = button;
  zoomImage.src = button.dataset.zoom;
  zoomImage.alt = button.dataset.caption;
  document.getElementById('zoom-caption').textContent = button.dataset.caption;
  dialog.showModal();
  document.body.style.overflow = 'hidden';
}));
document.getElementById('close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { document.body.style.overflow = ''; lastOpener?.focus(); });

// Reveal citations before moving to their anchors, including when a source URL is shared.
function revealSource(hash) {
  if (!hash.startsWith('#source-')) return;
  const item = document.getElementById(hash.slice(1));
  if (!item) return;
  const disclosure = item.closest('details');
  if (disclosure) disclosure.open = true;
  requestAnimationFrame(() => item.scrollIntoView({ block:'center' }));
}
document.querySelectorAll('a.ref').forEach(link => link.addEventListener('click', () => revealSource(link.hash)));
window.addEventListener('hashchange', () => revealSource(location.hash));
revealSource(location.hash);

// Match the Benzaiten page’s floating return control after the hero.
const backToTop = document.querySelector('.back-to-top');
const hero = document.querySelector('.hero');
function updateBackToTop() {
  backToTop.classList.toggle('on', hero.getBoundingClientRect().bottom < 90);
}
window.addEventListener('scroll', updateBackToTop, { passive: true });
window.addEventListener('resize', updateBackToTop);
updateBackToTop();
