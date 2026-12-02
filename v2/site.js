(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => 1 - Math.pow(1 - t, 3);                     // easeOutCubic
  const seg = (p, a, b) => clamp((p - a) / (b - a));              // 0..1 within [a,b]

  // ---------- header + menu ----------
  const head = $('.site-head');
  const btn = $('.menu-btn'), nav = $('#nav');
  btn?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? btn.dataset.close : btn.dataset.open;
  });

  // ---------- lightbox ----------
  const dlg = $('dialog.lightbox');
  if (dlg) {
    const big = $('img', dlg);
    $$('.gallery button').forEach((b) => b.addEventListener('click', () => {
      big.src = b.dataset.full; big.alt = $('img', b).alt; dlg.showModal();
    }));
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let vw = innerWidth, vh = innerHeight;

  // ---------- hero scene ----------
  const scene = $('[data-scene]');
  let S = null;
  if (scene) {
    const pin = $('.scene-pin', scene), slot = $('.scene-slot', scene), photo = $('.scene-photo', scene);
    S = {
      scene, pin, slot, photo,
      mark: $('.scene-mark', scene), hint: $('.scene-hint', scene), cap: $('.scene-cap', scene),
      copy: $$('.scene-copy > *', scene),
      guides: $$('.guide', scene), pts: $$('.guide-pt, .tag', scene),
    };
    if (reduce) scene.classList.add('static');
  }
  function measureScene() {
    if (!S) return;
    const pr = S.pin.getBoundingClientRect(), r = S.slot.getBoundingClientRect();
    Object.assign(S, { x: r.left - pr.left, y: r.top - pr.top, w: r.width, h: r.height, pw: pr.width, ph: pr.height });
    Object.assign(S.photo.style, { left: S.x + 'px', top: S.y + 'px', width: S.w + 'px', height: S.h + 'px' });
    // start state: photo fills the screen, zoomed so the brows sit just above centre
    const s0 = Math.max(S.pw / S.w, S.ph / S.h) * 1.18;
    let tx = S.pw / 2 - S.x - 0.5 * S.w * s0;
    let ty = S.ph * 0.46 - S.y - 0.31 * S.h * s0;
    tx = clamp(tx, S.pw - S.x - S.w * s0, -S.x);
    ty = clamp(ty, S.ph - S.y - S.h * s0, -S.y);
    Object.assign(S, { s0, tx0: tx, ty0: ty, R: S.w / 2 });
  }
  function drawScene() {
    if (!S) return;
    const r = S.scene.getBoundingClientRect();
    const p = reduce ? 1 : clamp(-r.top / (r.height - vh));
    const e = ease(seg(p, 0.08, 0.62));
    const s = lerp(S.s0, 1, e);
    S.photo.style.transform = `translate3d(${lerp(S.tx0, 0, e)}px, ${lerp(S.ty0, 0, e)}px, 0) scale(${s})`;
    // corners: square while full-bleed, arching as it settles (compensated for scale)
    const rad = (S.R * e) / s, rb = (6 * e) / s;
    S.photo.style.borderRadius = `${rad}px ${rad}px ${rb}px ${rb}px`;
    // giant wordmark lifts, spreads and fades
    const m = seg(p, 0, 0.32);
    S.mark.style.transform = `translate3d(0, calc(-50% - ${m * vh * 0.45}px), 0)`;
    S.mark.style.letterSpacing = `${0.04 + m * 0.35}em`;
    S.mark.style.opacity = 1 - ease(m);
    S.hint.style.opacity = 1 - seg(p, 0, 0.06);
    // brow mapping draws with the scroll
    S.guides.forEach((g, i) => { g.style.strokeDashoffset = 400 * (1 - ease(seg(p, 0.5 + i * 0.07, 0.66 + i * 0.07))); });
    const pt = seg(p, 0.74, 0.82);
    S.pts.forEach((el) => (el.style.opacity = pt));
    if (S.cap) { const c = seg(p, 0.8, 0.9); S.cap.style.opacity = c; S.cap.style.transform = `translateY(${(1 - c) * 12}px)`; }
    // copy rises in, staggered
    S.copy.forEach((el, i) => {
      const k = ease(seg(p, 0.34 + i * 0.07, 0.54 + i * 0.07));
      el.style.opacity = k; el.style.transform = `translate3d(0, ${(1 - k) * 60}px, 0)`;
    });
    head.classList.toggle('on-photo', p < 0.3);
    document.body.classList.toggle('in-scene', p < 0.999 && !reduce);
  }

  // ---------- film reel ----------
  const film = $('[data-film]');
  let F = null;
  if (film) {
    F = { film, track: $('.film-track', film), type: $('.film-type', film), figs: $$('.film-track figure', film) };
    if (reduce) film.classList.add('static');
  }
  function measureFilm() {
    if (!F || reduce) return;
    F.dist = Math.max(0, F.track.scrollWidth - vw);
    F.film.style.height = `${F.dist + vh * 1.6}px`;
  }
  function drawFilm() {
    if (!F || reduce) return;
    const r = F.film.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return;
    const p = clamp(-r.top / (r.height - vh));
    const e = seg(p, 0.08, 0.95);
    F.track.style.transform = `translate3d(${-e * F.dist}px, 0, 0)`;
    F.type.style.transform = `translate3d(${lerp(-5, -45, p)}vw, 0, 0)`;
    for (const f of F.figs) {
      const b = f.getBoundingClientRect();
      if (b.right < -50 || b.left > vw + 50) continue;
      const off = (b.left + b.width / 2 - vw / 2) / vw;            // -1..1 across the screen
      f.firstElementChild.style.translate = `${(-off * 9).toFixed(2)}% 0`;
    }
  }

  // ---------- generic layers (data-par, inner photo drift) ----------
  const layers = [
    ...$$('[data-par]').map((el) => ({ el, speed: +el.dataset.par, ref: el.parentElement })),
    ...$$('.split figure img').map((el) => ({ el, speed: -0.05, ref: el.parentElement })),
  ];
  function drawLayers() {
    if (reduce) return;
    const k = vw < 860 ? 0.6 : 1;
    for (const l of layers) {
      const r = l.ref.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const p = clamp((r.top + r.height / 2 - vh / 2) / ((vh + r.height) / 2), -1, 1);
      l.el.style.translate = `0 ${(p * l.speed * vh * k).toFixed(1)}px`;
    }
  }

  // ---------- loop ----------
  const frame = () => {
    head.classList.toggle('scrolled', scrollY > 8);
    drawScene(); drawFilm(); drawLayers();
  };
  const measure = () => { vw = innerWidth; vh = innerHeight; measureScene(); measureFilm(); frame(); };
  measure();
  addEventListener('load', measure);
  addEventListener('resize', measure);
  document.fonts?.ready.then(measure);

  if (!reduce && window.Lenis) {
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, anchors: { offset: -72 } });
    lenis.on('scroll', frame);
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  } else {
    let ticking = false;
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; frame(); }); } }, { passive: true });
  }
})();
