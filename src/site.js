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
})();
