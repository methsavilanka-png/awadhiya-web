/* awadhiya.online — High-Craft Motion & Micro-Interactions Engine (v7) */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function initProgressBar() {
    if (document.getElementById('awScrollBar')) return;
    const bar = document.createElement('div');
    bar.id = 'awScrollBar';
    bar.style.cssText = 'position:fixed;top:0;left:0;height:3px;width:0%;z-index:2000;background:linear-gradient(90deg,#a855f7,#f0be63,#38bdf8);box-shadow:0 0 12px rgba(240,190,99,0.75);pointer-events:none;transition:width 0.08s linear;';
    document.body.appendChild(bar);
    window.addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = h > 0 ? Math.min(100, (window.scrollY / h) * 100) + '%' : '0%';
    }, { passive: true });
  }

  function initCursorGlow() {
    if (window.matchMedia('(hover: none)').matches) return;
    const glow = document.createElement('div');
    glow.style.cssText = 'position:fixed;width:440px;height:440px;border-radius:50%;pointer-events:none;z-index:-1;background:radial-gradient(circle,rgba(168,85,247,0.16) 0%,rgba(240,190,99,0.08) 40%,transparent 70%);transform:translate(-50%,-50%);transition:opacity 0.4s;will-change:left,top;';
    document.body.appendChild(glow);
    let tx = innerWidth / 2, ty = innerHeight / 2, cx = tx, cy = ty;
    window.addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() {
      cx += (tx - cx) * 0.09;
      cy += (ty - cy) * 0.09;
      glow.style.left = cx + 'px';
      glow.style.top = cy + 'px';
      requestAnimationFrame(loop);
    })();
  }

  function initParticles() {
    if (document.getElementById('awParticles')) return;
    const cv = document.createElement('canvas');
    cv.id = 'awParticles';
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:-2;opacity:0.6;';
    document.body.appendChild(cv);
    const ctx = cv.getContext('2d');
    let w, h;
    const resize = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    const count = Math.min(48, Math.floor(innerWidth / 28));
    const colors = ['rgba(240,190,99,0.7)', 'rgba(192,132,252,0.65)', 'rgba(56,189,248,0.55)'];
    const dots = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.9 + 0.5,
      vx: (Math.random() - 0.5) * 0.24,
      vy: -Math.random() * 0.34 - 0.08,
      c: colors[Math.floor(Math.random() * colors.length)]
    }));
    (function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.x += d.vx; d.y += d.vy;
        if (d.y < -10) { d.y = h + 10; d.x = Math.random() * w; }
        if (d.x < -10) d.x = w + 10;
        if (d.x > w + 10) d.x = -10;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.c;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    })();
  }

  function initCardTilt() {
    if (window.matchMedia('(hover: none)').matches) return;
    document.addEventListener('pointermove', e => {
      const card = e.target.closest('.card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-6px) scale(1.015)`;
    }, { passive: true });
    document.addEventListener('pointerout', e => {
      const card = e.target.closest('.card');
      if (!card) return;
      if (!card.contains(e.relatedTarget)) card.style.transform = '';
    });
  }

  function initStagger() {
    const els = document.querySelectorAll('.reveal');
    els.forEach((el, i) => {
      el.style.transitionDelay = ((i % 4) * 75) + 'ms';
    });
  }

  function boot() {
    initProgressBar();
    initCursorGlow();
    initParticles();
    initCardTilt();
    initStagger();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
