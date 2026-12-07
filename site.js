{
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));
  const btn = document.querySelector('.menu'), links = document.querySelector('.links');
  if (btn && links) {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      links.classList.toggle('open', !open);
    });
    links.addEventListener('click', e => { if (e.target.tagName === 'A') { btn.setAttribute('aria-expanded', 'false'); links.classList.remove('open'); } });
  }
}
{
  document.querySelectorAll('.gal').forEach(g => {
    const tabs = g.querySelectorAll('.gtabs button'), img = g.querySelector('.gview img'), cap = g.querySelector('.gcap');
    const show = i => {
      tabs.forEach((b, j) => b.setAttribute('aria-selected', String(j === i)));
      img.src = tabs[i].dataset.img; img.alt = tabs[i].textContent; cap.textContent = tabs[i].dataset.cap;
    };
    tabs.forEach((b, i) => {
      b.addEventListener('click', () => show(i));
      b.addEventListener('keydown', e => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const k = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length; show(k); tabs[k].focus();
      });
    });
    show(0);
  });
}
