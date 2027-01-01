/* The page for Books and for each software in Scutoid Works: product.html?p=books. Words and pictures come from product-data.js, the board from books.js.
   Choosing another one swaps the content in place, so the page never reloads (Karthik, 1 Jan 2027) */
(function () {
  const $ = id => document.getElementById(id), nav = $('ppNav'), wrap = document.querySelector('.pp-wrap');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TITLE = {
    books: 'Everything in Scutoid Books, area by area.', inv: 'From the first bin to the last despatch.', pro: 'From a request to a bill that matches.',
    plm: 'Every part, file and change under control.', mes: 'What the shop floor sees, does and records.', qua: 'From the first defect to a fix that holds.', pm: 'From the first task to the last invoice.'
  };
  let now = askedFor('p') || KEYS[0], turn = 0;

  nav.innerHTML = '<i class="sn-pill" aria-hidden="true"></i>' + KEYS.map(x => `<a href="product.html?p=${x}">${INFO[x].label}</a>`).join('');
  const tab = k => nav.querySelectorAll('a')[KEYS.indexOf(k)], pill = nav.firstChild;
  function mark(k, move) {
    nav.querySelectorAll('a').forEach(a => a.removeAttribute('aria-current'));
    const t = tab(k); t.setAttribute('aria-current', 'page');
    pill.style.transitionDuration = move ? '' : '0s';
    pill.style.width = t.offsetWidth + 'px'; pill.style.transform = `translateX(${t.offsetLeft}px)`;
    nav.scrollTo({ left: t.offsetLeft - (nav.clientWidth - t.offsetWidth) / 2, behavior: move && !still ? 'smooth' : 'auto' });
  }

  function render(k) {
    const a = INFO[k], d = PD[k], name = k === 'books' ? 'Scutoid Books' : a.label, after = KEYS[(KEYS.indexOf(k) + 1) % KEYS.length];
    document.title = name + ' @ Scutoid AI Labs';
    document.querySelector('meta[name=description]').content = d.overview;
    $('ppLogo').src = a.logo; $('ppName').textContent = name; $('ppTag').textContent = d.tag; $('ppLead').textContent = d.overview;
    $('ppBadge').textContent = k === 'books' ? 'First release' : 'In development';
    $('ppPic').className = 'pcard pc-' + k; $('ppPic').innerHTML = '<div class="pc-pic">' + PIC[k] + '</div>';
    $('ppApp').href = 'products.html?app=' + k + '#see-app';
    $('bkTitle').textContent = TITLE[k]; wrap.querySelector('.bk>.caption').textContent = boardNote(k);
    $('ppBody').innerHTML = `
      <section id="uses"><h2>Business uses</h2><div class="grid3">${d.uses.map(([t, x]) => `<article class="card pad"><h3>${t}</h3><p>${x}</p></article>`).join('')}</div></section>
      ${d.move ? `<section id="migration"><h2>${d.move.title}</h2><p class="sub">${d.move.text}</p>
        <div class="grid4">${d.move.from.map(([c, t, x]) => `<article class="card pad int"><div class="int-top"><div class="tile ${c}"><svg class="i"><use href="#i-file"/></svg></div><span class="badge neutral dot">Planned</span></div><h3>${t}</h3><p>${x}</p></article>`).join('')}</div>
        <div class="grid3 int-points">${d.move.how.map(([t, x]) => `<div><b>${t}</b><p>${x}</p></div>`).join('')}</div></section>` : ''}
      <section id="faq"><h2>FAQs</h2>${d.faqs.map(([q, x]) => `<details class="faq"><summary>${q}</summary><p>${x}</p></details>`).join('')}</section>
      <nav class="pp-next" aria-label="More software"><a class="inline" href="products.html#products">All software</a><a class="btn btn-t2" href="product.html?p=${after}">Next: ${INFO[after].label}</a></nav>`;
  }

  // the old content leaves one way and the new comes in from the other, in the order of the bar
  const parts = () => [document.querySelector('.pp-in'), wrap.querySelector('.bk .head'), wrap.querySelector('.bk-cam'), $('ppBody')];
  const run = (frames, o) => Promise.all(parts().map((el, i) => el.classList.contains('bk-cam')
    ? el.animate(frames.map(f => ({ opacity: f.opacity })), o).finished : el.animate(frames, o).finished)).catch(() => {});
  async function go(k, { from = 'bar', push = true } = {}) {
    if (k === now) { if (from !== 'bar') scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }); return; }
    const mine = ++turn, way = KEYS.indexOf(k) > KEYS.indexOf(now) ? 1 : -1; now = k;
    if (push) try { history.pushState(null, '', 'product.html?p=' + k); } catch { /* the page still changes, only its address stays */ }
    mark(k, true);
    if (!still) { await run([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-24 * way}px)` }], { duration: 160, easing: 'ease-in', fill: 'forwards' }); if (mine !== turn) return; }
    // from the bar the reader stays at the board; from a menu or Next the page starts at the top
    const start = wrap.getBoundingClientRect().top + scrollY - 64, stay = from === 'bar' && scrollY >= start;
    render(k); showBoard(k);
    if (stay) scrollTo({ top: wrap.getBoundingClientRect().top + scrollY - 64, behavior: 'instant' });
    else if (from === 'link') { scrollTo({ top: 0, behavior: 'instant' }); $('ppName').focus({ preventScroll: true }); }
    parts().forEach(el => el.getAnimations().forEach(x => { if (!(x instanceof CSSTransition)) x.cancel(); }));
    if (!still) run([{ opacity: 0, transform: `translateX(${24 * way}px)` }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' });
  }

  render(now); mark(now, false);
  document.documentElement.classList.remove('filling');   // see .filling in styles.css
  // a link to one part of the page, such as #migration, works once that part is drawn
  // (no smooth scrolling until it has landed, and it lands again if the web font changed the height above)
  const root = document.documentElement; if (location.hash.length > 1) root.style.scrollBehavior = 'auto';
  addEventListener('load', () => {
    const at = location.hash.length > 1 && $('ppBody').querySelector(location.hash); if (!at) { root.style.scrollBehavior = ''; return; }
    const land = () => at.scrollIntoView({ behavior: 'instant' }); land();
    const y = scrollY, done = () => { if (Math.abs(scrollY - y) < 2) land(); root.style.scrollBehavior = ''; };
    if (document.fonts) document.fonts.ready.then(() => requestAnimationFrame(done)); else done();
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="product.html?p="]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    const k = new URLSearchParams(a.getAttribute('href').split('?')[1]).get('p'); if (!KEYS.includes(k)) return;
    e.preventDefault(); go(k, { from: nav.contains(a) ? 'bar' : 'link' });
  });
  addEventListener('popstate', () => go(askedFor('p') || KEYS[0], { push: false }));
  addEventListener('resize', () => mark(now, false));
  if (document.fonts) document.fonts.ready.then(() => mark(now, false));
  addEventListener('load', () => KEYS.forEach(k => { new Image().src = INFO[k].logo; }));   // so an icon never arrives late
})();
