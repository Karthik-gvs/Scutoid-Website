/* Practice Management: each drawing plays once, when it is first seen. Without JS or with reduced motion the finished drawing is shown.
   The floating bar marks the section on screen. */
(function () {
  const links = [...document.querySelectorAll('.sn-products a')], parts = links.map(a => document.querySelector(a.hash));
  const mark = () => {
    let on = -1;
    parts.forEach((s, n) => { if (s.getBoundingClientRect().top <= 180) on = n; });
    links.forEach((a, n) => { if (n !== on) a.removeAttribute('aria-current'); else if (!a.hasAttribute('aria-current')) a.setAttribute('aria-current', 'true'); });
  };
  let tick = false;
  addEventListener('scroll', () => { if (tick) return; tick = true; requestAnimationFrame(() => { mark(); tick = false; }); }, { passive: true });
  mark();

  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target); e.target.classList.replace('wait', 'go');
  }), { threshold: .3 });
  document.querySelectorAll('.draw').forEach(d => { d.classList.add('wait'); io.observe(d); });
})();
