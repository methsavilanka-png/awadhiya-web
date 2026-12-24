(function(){if(!document.querySelector('script[src*="supa.js"]')){const s=document.createElement('script');s.src='assets/supa.js';document.head.appendChild(s);}})();
/* awadhiya.online — Shared Runtime (v4 Reflect × Fluted Neon Glass) */
(function () {
  const PAGE = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  const NAV_ITEMS = [
    { href: 'index.html', ico: '🏠', si: 'මුල් පිටුව', en: 'Home', ta: 'முகப்பு' },
    { href: 'category.html?cat=buddhism', ico: '📚', si: 'ලිපි', en: 'Archive', ta: 'கட்டுரைகள்' },
    { href: 'map.html', ico: '🗺️', si: 'සිතියම', en: 'Map', ta: 'வரைபடம்' },
    { href: 'chat.html', ico: '💬', si: 'සංවාදය', en: 'Chat', ta: 'உரையாடல்' },
    { href: 'economy.html', ico: '📊', si: 'ආර්ථිකය', en: 'Economy', ta: 'பொருளாதாரம்' },
    { href: 'events.html', ico: '📅', si: 'උත්සව', en: 'Events', ta: 'நிகழ்வுகள்' },
    { href: 'media.html', ico: '🎬', si: 'මාධ්‍ය', en: 'Media', ta: 'ஊடகம்' }
  ];

  const CAT_LABELS = {
    buddhism: 'බුද්ධ ශාසනය හා දර්ශනය',
    history: 'ශ්‍රී ලංකා ඉතිහාසය',
    war: 'යුද ඉතිහාසය',
    heroes: 'ජාතික වීරයෝ',
    heritage: 'සංස්කෘතික උරුමය',
    coexistence: 'සහජීවනය හා සමගිය',
    politics: 'දේශපාලනය හා ආර්ථිකය'
  };

  const LANG_ORDER = ['si', 'en', 'ta'];
  const LANG_LABEL = { si: 'සිං → EN', en: 'EN → தமி', ta: 'தமி → සිං' };

  function getLang() { return localStorage.getItem('aw_lang') || 'si'; }
  function applyLang(l) {
    localStorage.setItem('aw_lang', l);
    document.querySelectorAll('[data-si]').forEach(el => {
      const val = el.getAttribute('data-' + l) || el.getAttribute('data-si');
      if (val) el.textContent = val;
    });
    const btn = document.getElementById('langBtn');
    if (btn) btn.textContent = LANG_LABEL[l] || 'සිං / EN';
  }

  function applyGlassMode() {
    const mode = localStorage.getItem('aw_glass') || 'clear';
    document.body.classList.toggle('frosted', mode === 'frosted');
    const btn = document.getElementById('glassBtn');
    if (btn) btn.textContent = mode === 'frosted' ? '✨ Clear' : '🧊 Frost';
  }

  function getUser() {
    try { return JSON.parse(localStorage.getItem('aw_member') || 'null'); } catch (_) { return null; }
  }
  function updateAuthBtn() {
    const btn = document.getElementById('authOpenBtn');
    if (!btn) return;
    const u = getUser();
    if (u && u.name) {
      btn.innerHTML = `👤 <span>${u.name}</span>`;
      btn.classList.add('gold');
      btn.classList.remove('primary');
    } else {
      btn.innerHTML = `✨ <span data-si="ලියාපදිංචි වන්න" data-en="Join Free" data-ta="இணையுங்கள்">ලියාපදිංචි වන්න</span>`;
      btn.classList.add('primary');
      btn.classList.remove('gold');
      applyLang(getLang());
    }
  }

  window.awToast = function (msg) {
    let t = document.getElementById('awToast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'awToast';
      t.className = 'toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(window.__awToastT);
    window.__awToastT = setTimeout(() => t.classList.remove('show'), 2800);
  };

  function isActive(href) {
    const base = href.split('?')[0];
    return PAGE === base || (PAGE === '' && base === 'index.html');
  }

  function mountChrome() {
    if (!document.querySelector('.aurora')) {
      const a = document.createElement('div');
      a.className = 'aurora';
      a.innerHTML = '<div class="orb orb-1"></div><div class="orb orb-2"></div><div class="orb orb-3"></div>';
      document.body.prepend(a);
    }

    const top = document.createElement('div');
    top.className = 'topbar-wrap';
    top.innerHTML = `
      <header class="topbar">
        <a class="brand" href="index.html">
          <img src="assets/logo.jpg" alt="අවධිය">
          <div>
            <span class="brand-name">අවධිය</span>
            <span class="brand-sub">AWADHIYA.ONLINE</span>
          </div>
        </a>
        <nav class="nav-pill">
          ${NAV_ITEMS.map(it => `<a href="${it.href}" class="${isActive(it.href) ? 'active' : ''}" data-si="${it.si}" data-en="${it.en}" data-ta="${it.ta}">${it.si}</a>`).join('')}
        </nav>
        <div class="top-actions">
          <button class="pill-btn" id="megaOpenBtn" title="All Sections">☰ <span class="hide-sm">මෙනුව</span></button>
          <button class="pill-btn" id="searchOpenBtn" title="Search (Ctrl+K)">🔍 <span class="hide-sm">⌘K</span></button>
          <button class="pill-btn hide-sm" id="glassBtn" title="Glass Mode">🧊 Frost</button>
          <button class="pill-btn" id="langBtn" title="Sinhala / English / Tamil">සිං → EN</button>
          <button class="pill-btn primary" id="authOpenBtn">✨ ලියාපදිංචි වන්න</button>
        </div>
      </header>
    `;
    document.body.prepend(top);

    const dock = document.createElement('div');
    dock.className = 'dock-wrap';
    dock.innerHTML = `
      <nav class="dock">
        ${NAV_ITEMS.map(it => `
          <a href="${it.href}" class="${isActive(it.href) ? 'active' : ''}">
            <span class="ico">${it.ico}</span>
            <span data-si="${it.si}" data-en="${it.en}" data-ta="${it.ta}">${it.si}</span>
          </a>`).join('')}
      </nav>
    `;
    document.body.appendChild(dock);

    // Search Modal
    const sModal = document.createElement('div');
    sModal.className = 'modal-bg';
    sModal.id = 'awSearchModal';
    sModal.innerHTML = `
      <div class="modal-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <div style="font-weight:700;font-size:17px;">✨ Spotlight සෙවුම (ලිපි & මාතෘකා 700)</div>
          <button class="pill-btn" id="searchCloseBtn">✕</button>
        </div>
        <input class="search-input" id="awSearchInput" type="text" placeholder="උදා: මිහිඳු, මුල්ලේරියාව, සිගිරිය, කැප්පෙටිපොළ, ආර්ථිකය..." />
        <div id="awSearchResults" style="margin-top:12px;"></div>
      </div>
    `;
    document.body.appendChild(sModal);

    // Registration / Profile Modal
    const aModal = document.createElement('div');
    aModal.className = 'modal-bg';
    aModal.id = 'awAuthModal';
    aModal.innerHTML = `
      <div class="modal-card" style="max-width:480px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <h3 style="margin:0;">👤 අවධිය සාමාජිකත්වය (නොමිලේ)</h3>
          <button class="pill-btn" id="authCloseBtn">✕</button>
        </div>
        <p style="font-size:13px;color:var(--muted);margin:0 0 14px;line-height:1.6;">
          ලියාපදිංචි වුණාම ඔබේ නම සහ දිස්ත්‍රික්කය Chat Rooms, Comments සහ දිස්ත්‍රික් සිතියමට ස්වයංක්‍රීයව යෙදේ.
        </p>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <input class="search-input" id="regName" placeholder="ඔබේ නම / Alias (උදා: අවිශ්ක)" />
          <input class="search-input" id="regEmail" type="email" placeholder="විද්‍යුත් තැපෑල (Email - විකල්ප)" />
          <select class="search-input" id="regDistrict">
            <option>කොළඹ (Colombo)</option><option>ගම්පහ (Gampaha)</option><option>මහනුවර (Kandy)</option>
            <option>කුරුණෑගල (Kurunegala)</option><option>මාතලේ (Matale)</option><option>දඹුල්ල (Dambulla)</option>
            <option>ගාල්ල (Galle)</option><option>මාතර (Matara)</option><option>අනුරාධපුර (Anuradhapura)</option>
            <option>යාපනය (Jaffna)</option><option>මඩකලපුව (Batticaloa)</option><option>ත්‍රිකුණාමලය (Trincomalee)</option>
            <option>බදුල්ල (Badulla)</option><option>රත්නපුර (Ratnapura)</option><option>කෑගල්ල (Kegalle)</option>
            <option>පුත්තලම (Puttalam)</option><option>කළුතර (Kalutara)</option><option>නුවරඑළිය (Nuwara Eliya)</option>
            <option>හම්බන්තොට (Hambantota)</option><option>අම්පාර (Ampara)</option><option>මොණරාගල (Monaragala)</option>
            <option>වවුනියාව (Vavuniya)</option><option>මන්නාරම (Mannar)</option><option>කිලිනොච්චි (Kilinochchi)</option>
            <option>මුලතිව් (Mullaitivu)</option><option>විදේශගත ශ්‍රී ලාංකික</option>
          </select>
          <select class="search-input" id="regRole">
            <option>පාඨකයා / ගවේෂකයා</option>
            <option>ලේඛකයා / පර්යේෂකයා</option>
            <option>ශිෂ්‍යයා</option>
            <option>ස්වේච්ඡා සේවකයා</option>
          </select>
          <div style="display:flex;gap:8px;margin-top:4px;">
            <button class="pill-btn primary" id="regSaveBtn" style="flex:1;justify-content:center;padding:12px;">✨ සාමාජිකත්වය ලබාගන්න</button>
            <button class="pill-btn" id="regLogoutBtn" style="display:none;">ඉවත් වන්න</button>
          </div>
          <div style="font-size:11px;color:var(--soft);text-align:center;margin-top:4px;">
            * දැනට profile එක ඔබේ device එකේ (`localStorage`) සුරැකේ. Supabase Auth සමඟ global login සක්‍රීය කළ හැක.
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(aModal);

    // Events
    document.getElementById('glassBtn').addEventListener('click', () => {
      const next = document.body.classList.contains('frosted') ? 'clear' : 'frosted';
      localStorage.setItem('aw_glass', next);
      applyGlassMode();
      awToast(next === 'frosted' ? 'Frosted Glass සක්‍රීය කළා' : 'Clear Neon Glass සක්‍රීය කළා');
    });

    document.getElementById('langBtn').addEventListener('click', () => {
      const cur = getLang();
      const next = LANG_ORDER[(LANG_ORDER.indexOf(cur) + 1) % LANG_ORDER.length];
      applyLang(next);
      awToast(next === 'en' ? 'English Mode' : next === 'ta' ? 'தமிழ் மொழி' : 'සිංහල භාෂාව සක්‍රීයයි');
    });

    const openSearch = () => { sModal.classList.add('open'); setTimeout(() => document.getElementById('awSearchInput').focus(), 60); loadSearchIndex(); };
    
    // Mega Menu Modal (Full-Site Directory)
    const mModal = document.createElement('div');
    mModal.className = 'modal-bg';
    mModal.id = 'awMegaModal';
    mModal.innerHTML = `
      <div class="modal-card" style="max-width:860px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <h3 style="margin:0;">🧭 awadhiya.online — සම්පූර්ණ මෙනුව</h3>
          <button class="pill-btn" id="megaCloseBtn">✕</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;">
          <div class="glass" style="padding:16px;border-radius:18px;">
            <div style="font-size:11px;color:var(--violet-soft);font-weight:700;margin-bottom:8px;">ප්‍රධාන පිටු</div>
            <div style="display:flex;flex-direction:column;gap:8px;font-size:14px;">
              <a href="index.html">🏠 මුල් පිටුව</a>
              <a href="events.html">📅 උත්සව හා දින දර්ශනය</a>
              <a href="heritage-map.html">🧭 සංචාරක & උරුම (Google Maps)</a>
              <a href="map.html">🗺️ දිස්ත්‍රික් සාමාජික සිතියම (25)</a>
              <a href="chat.html">💬 ප්‍රජා සංවාද කුටි (5)</a>
              <a href="economy.html">📊 ආර්ථික දර්ශක (2022–2025)</a>
              <a href="media.html">🎬 YouTube & මාධ්‍ය Hub</a>
              <a href="index.html#community">💡 Comments & යෝජනා</a>
            </div>
          </div>
          <div class="glass" style="padding:16px;border-radius:18px;">
            <div style="font-size:11px;color:var(--gold-bright);font-weight:700;margin-bottom:8px;">ලිපි ප්‍රවර්ග (7 × 100)</div>
            <div style="display:flex;flex-direction:column;gap:8px;font-size:14px;">
              <a href="category.html?cat=buddhism">☸️ බුද්ධ ශාසනය හා දර්ශනය</a>
              <a href="category.html?cat=history">🏛️ ශ්‍රී ලංකා ඉතිහාසය</a>
              <a href="category.html?cat=war">⚔️ යුද ඉතිහාසය</a>
              <a href="category.html?cat=heroes">🦁 ජාතික වීරයෝ</a>
              <a href="category.html?cat=heritage">🪔 සංස්කෘතික උරුමය</a>
              <a href="category.html?cat=coexistence">🤝 සහජීවනය හා සමගිය</a>
              <a href="category.html?cat=politics">⚖️ දේශපාලනය & ආර්ථිකය</a>
            </div>
          </div>
          <div class="glass" style="padding:16px;border-radius:18px;">
            <div style="font-size:11px;color:var(--cyan);font-weight:700;margin-bottom:8px;">ආයතනික & නීතිමය</div>
            <div style="display:flex;flex-direction:column;gap:8px;font-size:14px;">
              <a href="about.html">📜 අප ගැන (About)</a>
              <a href="rti.html">⚖️ RTI තොරතුරු පනත</a>
              <a href="category.html?cat=buddhism&tab=roadmap">📋 මාතෘකා 700 Roadmap</a>
              <a href="sitemap.xml">🗺️ Sitemap.xml</a>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(mModal);
    document.getElementById('megaOpenBtn').addEventListener('click', () => mModal.classList.add('open'));
    document.getElementById('megaCloseBtn').addEventListener('click', () => mModal.classList.remove('open'));
    mModal.addEventListener('click', e => { if (e.target === mModal) mModal.classList.remove('open'); });

    document.getElementById('searchOpenBtn').addEventListener('click', openSearch);
    document.getElementById('searchCloseBtn').addEventListener('click', () => sModal.classList.remove('open'));
    sModal.addEventListener('click', e => { if (e.target === sModal) sModal.classList.remove('open'); });
    document.addEventListener('keydown', e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
      if (e.key === 'Escape') { sModal.classList.remove('open'); aModal.classList.remove('open'); }
    });
    document.getElementById('awSearchInput').addEventListener('input', e => renderSearch(e.target.value));

    const openAuth = () => {
      const u = getUser();
      document.getElementById('regName').value = u ? u.name : '';
      document.getElementById('regEmail').value = u ? (u.email || '') : '';
      if (u && u.district) document.getElementById('regDistrict').value = u.district;
      if (u && u.role) document.getElementById('regRole').value = u.role;
      document.getElementById('regLogoutBtn').style.display = u ? 'inline-flex' : 'none';
      aModal.classList.add('open');
    };
    document.getElementById('authOpenBtn').addEventListener('click', openAuth);
    document.getElementById('authCloseBtn').addEventListener('click', () => aModal.classList.remove('open'));
    aModal.addEventListener('click', e => { if (e.target === aModal) aModal.classList.remove('open'); });
    document.getElementById('regSaveBtn').addEventListener('click', () => {
      const name = (document.getElementById('regName').value || '').trim();
      if (!name) { awToast('කරුණාකර ඔබේ නම ඇතුළත් කරන්න'); return; }
      const u = {
        name: name.slice(0, 26),
        email: (document.getElementById('regEmail').value || '').trim(),
        district: document.getElementById('regDistrict').value,
        role: document.getElementById('regRole').value,
        joined: new Date().toISOString()
      };
      localStorage.setItem('aw_member', JSON.stringify(u));
      localStorage.setItem('aw_chat_user', u.name);
      localStorage.setItem('aw_chat_dist', u.district.split(' ')[0]);
      updateAuthBtn();
      aModal.classList.remove('open');
      if (window.awDB && window.awDB.addMember) {
        const distEn = (u.district.match(/\(([^)]+)\)/) || [null, u.district.split(' ')[0]])[1];
        window.awDB.addMember(u.name, distEn, u.role).catch(() => {});
      }
      awToast(`ආයුබෝවන් ${u.name}! ඔබ දිස්ත්‍රික් සිතියමටත් ස්වයංක්‍රීයව එකතු වුණා!`);
    });
    document.getElementById('regLogoutBtn').addEventListener('click', () => {
      localStorage.removeItem('aw_member');
      updateAuthBtn();
      aModal.classList.remove('open');
      awToast('ඔබ ඉවත් වුණා.');
    });

    applyGlassMode();
    applyLang(getLang());
    updateAuthBtn();
  }

  let __searchIndex = null;
  async function loadSearchIndex() {
    if (__searchIndex) { renderSearch(document.getElementById('awSearchInput').value); return; }
    const items = [];
    NAV_ITEMS.forEach(n => items.push({ title: `${n.ico} ${n.si} (${n.en})`, sub: 'පිටුව', href: n.href, type: 'page' }));
    items.push({ title: '🧭 සංචාරක හා උරුම ස්ථාන (Google Maps)', sub: 'පිටුව', href: 'heritage-map.html', type: 'page' });
    items.push({ title: '📜 අප ගැන (About)', sub: 'පිටුව', href: 'about.html', type: 'page' });
    items.push({ title: '⚖️ තොරතුරු දැනගැනීමේ පනත (RTI)', sub: 'පිටුව', href: 'rti.html', type: 'page' });

    try {
      const r = await fetch('data/roadmap.json');
      if (r.ok) {
        const data = await r.json();
        Object.keys(data).forEach(cat => {
          (data[cat] || []).forEach((title, idx) => {
            items.push({ title, sub: `${CAT_LABELS[cat] || cat} • #${idx + 1}`, href: `category.html?cat=${cat}&tab=roadmap`, type: 'roadmap' });
          });
        });
      }
    } catch (_) {}

    await Promise.all(Object.keys(CAT_LABELS).map(async cat => {
      try {
        const r = await fetch(`data/${cat}.json`);
        if (!r.ok) return;
        const raw = await r.json();
        const arr = Array.isArray(raw) ? raw : (raw.articles || []);
        arr.forEach(art => {
          items.unshift({
            title: art.title_si || art.title || '',
            sub: `${CAT_LABELS[cat]} • සම්පූර්ණ ලිපිය`,
            href: `category.html?cat=${cat}&id=${encodeURIComponent(art.id || '')}`,
            type: 'article'
          });
        });
      } catch (_) {}
    }));

    __searchIndex = items;
    renderSearch(document.getElementById('awSearchInput').value);
  }

  function renderSearch(q) {
    const box = document.getElementById('awSearchResults');
    if (!box || !__searchIndex) return;
    const term = (q || '').trim().toLowerCase();
    const hits = term
      ? __searchIndex.filter(it => (it.title + ' ' + it.sub).toLowerCase().includes(term)).slice(0, 14)
      : __searchIndex.slice(0, 10);
    box.innerHTML = hits.length ? hits.map(h => `
      <a class="search-hit" href="${h.href}">
        <div>
          <div style="font-weight:600;font-size:14px;">${h.title}</div>
          <div style="font-size:12px;color:var(--muted);margin-top:2px;">${h.sub}</div>
        </div>
        <span class="badge ${h.type === 'article' ? 'gold' : 'violet'}">${h.type === 'article' ? 'ලිපිය' : h.type === 'roadmap' ? 'මාතෘකාව' : 'යන්න'}</span>
      </a>`).join('') : '<div style="color:var(--muted);font-size:13px;padding:12px;">ගැළපෙන ප්‍රතිඵල හමු නොවීය.</div>';
  }

  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in-view')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
    }), { threshold: 0.08 });
    els.forEach(el => io.observe(el));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { mountChrome(); initReveal(); });
  } else {
    mountChrome(); initReveal();
  }
})();

(function(){
  if (!document.querySelector('script[src*="motion.js"]')) {
    const s = document.createElement('script');
    s.src = 'assets/motion.js';
    s.defer = true;
    document.head.appendChild(s);
  }
})();
