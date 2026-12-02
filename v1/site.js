(() => {
  const head = document.querySelector('.site-head');
  const onScroll = () => head.classList.toggle('scrolled', window.scrollY > 8);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });

  const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  btn?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? btn.dataset.close : btn.dataset.open;
  });

  const dlg = document.querySelector('dialog.lightbox');
  if (dlg) {
    const big = dlg.querySelector('img');
    document.querySelectorAll('.gallery button').forEach((b) => b.addEventListener('click', () => {
      big.src = b.dataset.full; big.alt = b.querySelector('img').alt; dlg.showModal();
    }));
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  }

  // Parallax: each layer moves by speed x viewport height across its pass through the screen.
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const layers = [
    ...[...document.querySelectorAll('[data-par]')].map((el) => ({ el, speed: +el.dataset.par, ref: el.parentElement })),
    ...[...document.querySelectorAll('.split figure img')].map((el) => ({ el, speed: -0.04, ref: el.parentElement })),
  ];
  if (!layers.length) return;
  let vh = innerHeight, scale = 1, ticking = false;
  const measure = () => { vh = innerHeight; scale = innerWidth < 860 ? 0.5 : 1; };
  const update = () => {
    ticking = false;
    if (reduce.matches) { layers.forEach(({ el }) => (el.style.translate = '')); return; }
    for (const l of layers) {
      const r = l.ref.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / ((vh + r.height) / 2)));
      l.el.style.translate = `0 ${(p * l.speed * vh * scale).toFixed(1)}px`;
    }
  };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  measure(); update();
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', () => { measure(); request(); });
  reduce.addEventListener?.('change', request);
})();
