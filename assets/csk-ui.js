/* Progressive enhancement only. All service copy and FAQ answers are HTML. */
(() => {
  const header = document.querySelector('.site-header');
  const toggle = header?.querySelector('.menu-toggle');
  const links = header?.querySelector('.nav-links');
  if (!toggle || !links) return;
  const compact = window.matchMedia('(max-width: 1099px)');
  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    toggle.querySelector('.menu-icon').textContent = open ? '×' : '☰';
    links.classList.toggle('is-open', open);
  }
  toggle.hidden = false;
  header.classList.add('menu-ready');
  setOpen(false);
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  links.addEventListener('click', event => {
    if (compact.matches && event.target.closest('a')) setOpen(false);
  });
  compact.addEventListener('change', () => setOpen(false));
  // Preserve fragment journeys into native disclosures (e.g. extra prices).
  function revealHash() {
    if (!location.hash) return;
    let node = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    while (node) { if (node.tagName === 'DETAILS') node.open = true; node = node.parentElement; }
    document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  }
  window.addEventListener('hashchange', revealHash);
  revealHash();
})();
