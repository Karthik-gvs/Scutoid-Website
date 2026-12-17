/* Pricing: switch the plans between Scutoid Works and Works with Finance */
(function () {
  const tabs = [...document.querySelectorAll('[data-pack-btn]')];
  const panel = document.getElementById('plans');
  if (!tabs.length || !panel) return;
  const set = (pack, focus) => {
    tabs.forEach(t => {
      const on = t.dataset.packBtn === pack;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      if (on) { panel.setAttribute('aria-labelledby', t.id); if (focus) t.focus(); }
    });
    panel.querySelectorAll('[data-pack]').forEach(li => { li.hidden = li.dataset.pack !== pack; });
    history.replaceState(null, '', pack === 'fin' ? '?pack=finance' : location.pathname);
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => set(t.dataset.packBtn));
    t.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      set(tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length].dataset.packBtn, true);
    });
  });
  if (new URLSearchParams(location.search).get('pack') === 'finance') set('fin');
})();
