{
  const root = document.documentElement;
  const set = (l) => {
    root.dataset.lang = l; root.lang = l;
    for (const b of document.querySelectorAll('.lang button')) b.setAttribute('aria-pressed', String(b.dataset.l === l));
    try { localStorage.setItem('dd-lang', l); } catch (e) {}
  };
  let start = 'sq';
  try { start = localStorage.getItem('dd-lang') || 'sq'; } catch (e) {}
  if (location.hash === '#en') start = 'en';
  set(start === 'en' ? 'en' : 'sq');
  for (const b of document.querySelectorAll('.lang button')) b.addEventListener('click', () => set(b.dataset.l));
}
