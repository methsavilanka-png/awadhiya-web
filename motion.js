/* awadhiya.online — Hi-Tech Motion, Neural Constellation & Liquid Glass Specular Engine (v8) */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function initProgressBar() {
    if (document.getElementById('awScrollBar')) return;
    const bar = document.createElement('div');
    bar.id = 'awScrollBar';
    bar.style.cssText = 'position:fixed;top:0;left:0;height:3px;width:0%;z-index:2000;background:linear-gradient(90deg,#8b5cf6,#22d3ee,#f5c35b);box-shadow:0 0 16px rgba(34,211,238,0.85);pointer-events:none;transition:width 0.08s linear;';
    document.body.appendChild(bar);
    window.addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = h > 0 ? Math.min(100, (window.scrollY / h) * 100) + '%' : '0%';
    }, { passive: true });
  }

  function initCursorGlow() {
    if (window.matchMedia('(hover: none)').matches) return;
    const glow = document.createElement('div');
    glow.style.cssText = 'position:fixed;width:520px;height:520px;border-radius:50%;pointer-events:none;z-index:-1;background:radial-gradient(circle,rgba(139,92,246,0.2) 0%,rgba(34,211,238,0.1) 36%,rgba(245,195,91,0.06) 56%,transparent 72%);transform:translate(-50%,-50%);transition:opacity 0.4s;will-change:left,top;';
    document.body.appendChild(glow);
    let tx = innerWidth / 2, ty = innerHeight / 2, cx = tx, cy = ty;
    window.addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() {
      cx += (tx - cx) * 0.1;
      cy += (ty - cy) * 0.1;
      glow.style.left = cx + 'px';
      glow.style.top = cy + 'px';
      requestAnimationFrame(loop);
    })();
  }

  // Hi-Tech Neural Constellation Network Canvas
  function initConstellation() {
    if (document.getElementById('awParticles')) return;
    const cv = document.createElement('canvas');
    cv.id = 'awParticles';
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:-2;opacity:0.75;';
    document.body.appendChild(cv);
    const ctx = cv.getContext('2d');
    let w, h, mx = -999, my = -999;
    const resize = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });

    const count = Math.min(54, Math.max(24, Math.floor(innerWidth / 26)));
    const colors = ['rgba(34,211,238,0.85)', 'rgba(192,132,252,0.85)', 'rgba(245,195,91,0.82)'];
    const dots = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2 + 0.8,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      c: colors[Math.floor(Math.random() * colors.length)]
    }));

    (function draw() {
      ctx.clearRect(0, 0, w, h);
      const isLight = document.body.classList.contains('light-mode');
      const linkAlpha = isLight ? 0.13 : 0.18;
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;

        // Draw dot
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.c;
        ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < dots.length; j++) {
          const d2 = dots[j];
          const dx = d.x - d2.x, dy = d.y - d2.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(d2.x, d2.y);
            ctx.strokeStyle = `rgba(168,85,247,${((1 - dist / 135) * linkAlpha).toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
        // Connect to cursor
        const md = Math.hypot(d.x - mx, d.y - my);
        if (md < 165) {
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(mx, my);
          ctx.strokeStyle = `rgba(34,211,238,${((1 - md / 165) * 0.34).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      requestAnimationFrame(draw);
    })();
  }

  // Interactive Liquid Glass Specular Spotlight + 3D Card Tilt
  function initGlassSpotlightAndTilt() {
    if (window.matchMedia('(hover: none)').matches) return;
    document.addEventListener('pointermove', e => {
      const glass = e.target.closest('.glass, .card');
      if (!glass) return;
      const r = glass.getBoundingClientRect();
      glass.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      glass.style.setProperty('--my', (e.clientY - r.top) + 'px');
      if (glass.classList.contains('card')) {
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        glass.style.transform = `perspective(950px) rotateX(${(-py * 5.5).toFixed(2)}deg) rotateY(${(px * 5.5).toFixed(2)}deg) translateY(-6px) scale(1.014)`;
      }
    }, { passive: true });
    document.addEventListener('pointerout', e => {
      const card = e.target.closest('.card');
      if (!card) return;
      if (!card.contains(e.relatedTarget)) card.style.transform = '';
    });
  }

  function initStagger() {
    document.querySelectorAll('.reveal').forEach((el, i) => {
      el.style.transitionDelay = ((i % 4) * 75) + 'ms';
    });
  }

  function boot() {
    initProgressBar();
    initCursorGlow();
    initConstellation();
    initGlassSpotlightAndTilt();
    initStagger();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
