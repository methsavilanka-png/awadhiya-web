/* awadhiya.online — Flagship Navigation, Light/Dark Theme, Full-Site Trilingual, Real Email OTP Auth, Popup Calendar & WhatsApp */
(function () {
  if (!document.querySelector('script[src*="supa.js"]')) {
    const s = document.createElement('script'); s.src = 'assets/supa.js'; document.head.appendChild(s);
  }
  if (!document.querySelector('script[src*="motion.js"]')) {
    const m = document.createElement('script'); m.src = 'assets/motion.js'; m.defer = true; document.head.appendChild(m);
  }

  const PAGE = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const CAT_LABELS = {
    buddhism: 'බුද්ධ ශාසනය හා දර්ශනය',
    history: 'ශ්‍රී ලංකා ඉතිහාසය',
    war: 'යුද ඉතිහාසය',
    heroes: 'ජාතික වීරයෝ',
    heritage: 'සංස්කෘතික උරුමය',
    coexistence: 'සහජීවනය හා සමගිය',
    politics: 'දේශපාලනය හා ආර්ථිකය'
  };

  window.awToast = function (msg) {
    let t = document.getElementById('awToast');
    if (!t) { t = document.createElement('div'); t.id = 'awToast'; t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(window.__awToastT);
    window.__awToastT = setTimeout(() => t.classList.remove('show'), 3200);
  };

  function getTheme() { return localStorage.getItem('aw_theme') || 'dark'; }
  function applyTheme(t) {
    localStorage.setItem('aw_theme', t);
    document.body.classList.toggle('light-mode', t === 'light');
    document.querySelectorAll('.theme-toggle-btn').forEach(b => {
      b.innerHTML = t === 'light' ? '🌙 Dark' : '☀️ Light';
    });
  }

  // ===== FULL-SITE TRILINGUAL TRANSLATION (සිංහල / English / தமிழ்) =====
  function setGoogTransCookie(val) {
    const host = location.hostname;
    if (!val) {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      if (host && host.includes('.')) {
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.' + host + ';';
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=' + host + ';';
      }
      return;
    }
    document.cookie = 'googtrans=' + val + '; path=/;';
    if (host && host.includes('.')) {
      document.cookie = 'googtrans=' + val + '; path=/; domain=.' + host + ';';
    }
  }

  window.awGoogleTranslateInit = function () {
    if (window.google && window.google.translate) {
      new window.google.translate.TranslateElement({
        pageLanguage: 'si',
        includedLanguages: 'si,en,ta',
        autoDisplay: false
      }, 'aw_gt_el');
    }
  };

  function ensureGoogleTranslateLoaded() {
    if (!document.getElementById('aw_gt_el')) {
      const d = document.createElement('div');
      d.id = 'aw_gt_el';
      d.style.display = 'none';
      document.body.appendChild(d);
    }
    if (!document.getElementById('aw_gt_script')) {
      const sc = document.createElement('script');
      sc.id = 'aw_gt_script';
      sc.src = 'https://translate.google.com/translate_a/element.js?cb=awGoogleTranslateInit';
      sc.async = true;
      document.head.appendChild(sc);
    }
  }

  function getLang() { return localStorage.getItem('aw_lang') || 'si'; }

  function applyLang(l, userTriggered) {
    const prev = getLang();
    localStorage.setItem('aw_lang', l);
    document.querySelectorAll('[data-si]').forEach(el => {
      const val = el.getAttribute('data-' + l) || el.getAttribute('data-si');
      if (val) el.textContent = val;
    });
    document.querySelectorAll('.lang-opt').forEach(b => b.classList.toggle('active', b.dataset.lang === l));

    if (l === 'en' || l === 'ta') {
      setGoogTransCookie('/si/' + l);
      ensureGoogleTranslateLoaded();
      if (userTriggered) {
        const combo = document.querySelector('.goog-te-combo');
        if (combo) {
          combo.value = l;
          combo.dispatchEvent(new Event('change'));
        } else {
          setTimeout(() => location.reload(), 180);
        }
      }
    } else {
      setGoogTransCookie('');
      if (userTriggered && prev !== 'si') {
        location.reload();
      }
    }
  }

  function getUser() {
    try { return JSON.parse(localStorage.getItem('aw_member') || 'null'); } catch (_) { return null; }
  }
  function updateAuthUI() {
    const u = getUser();
    document.querySelectorAll('.auth-open-btn').forEach(btn => {
      if (u && u.name) {
        btn.innerHTML = `${u.verified ? '✅' : '👤'} ${u.name}`;
        btn.classList.remove('primary');
        btn.classList.add('gold');
      } else {
        btn.innerHTML = `✨ <span data-si="ලියාපදිංචි වන්න" data-en="Sign Up / Login" data-ta="பதிவு / உள்நுழைவு">ලියාපදිංචි වන්න</span>`;
        btn.classList.add('primary');
        btn.classList.remove('gold');
      }
    });
    applyLang(getLang(), false);
  }

  function isActive(file) { return PAGE === file || (PAGE === '' && file === 'index.html'); }

  function mountHeaderAndFooter() {
    // Hi-Tech Aurora + 3 Liquid Gradient Orbs
    if (!document.querySelector('.aurora')) {
      const a = document.createElement('div');
      a.className = 'aurora';
      a.innerHTML = '<div class="orb orb-1"></div><div class="orb orb-2"></div><div class="orb orb-3"></div>';
      document.body.prepend(a);
    }

    const waShareSite = 'https://wa.me/?text=' + encodeURIComponent('අවධිය (awadhiya.online) — ශ්‍රී ලංකා ඉතිහාසය, බුද්ධ දර්ශනය, සිතියම්, උත්සව සහ ප්‍රජා සංවාද වේදිකාවට එක්වන්න: https://awadhiya.online');

    // Sticky National Portal Header
    const header = document.createElement('header');
    header.className = 'site-header';
    header.innerHTML = `
      <div class="utility-bar">
        <div class="utility-left">
          <span><span class="pulse-dot"></span> <b class="notranslate">awadhiya.online</b> — ශ්‍රී ලංකා උරුමය, දර්ශනය හා සහජීවනය</span>
          <span id="slClock" style="opacity:0.85;"></span>
        </div>
        <div class="utility-right">
          <a href="${waShareSite}" target="_blank" rel="noopener" style="color:var(--emerald);font-weight:700;">📲 WhatsApp Share</a>
          <div class="lang-group notranslate" title="Full-Site Language Switch">
            <button class="lang-opt" data-lang="si">සිංහල</button>
            <button class="lang-opt" data-lang="en">EN</button>
            <button class="lang-opt" data-lang="ta">தமிழ்</button>
          </div>
          <button class="pill-btn theme-toggle-btn notranslate" style="padding:4px 11px;font-size:11.5px;">☀️ Light</button>
        </div>
      </div>

      <div class="main-nav-inner">
        <a class="brand" href="index.html">
          <img src="assets/logo.jpg" alt="අවධිය ලෝගෝව" />
          <div>
            <span class="brand-name">අවධිය</span>
            <span class="brand-sub notranslate">AWADHIYA.ONLINE</span>
          </div>
        </a>

        <nav class="desktop-nav" aria-label="Main Navigation">
          <a class="nav-link ${isActive('index.html') ? 'active' : ''}" href="index.html" data-si="මුල් පිටුව" data-en="Home" data-ta="முகப்பு">මුල් පිටුව</a>

          <div class="nav-item">
            <button class="nav-link ${isActive('category.html') ? 'active' : ''}" data-si="ලිපි ප්‍රවර්ග ▾" data-en="Articles ▾" data-ta="கட்டுரைகள் ▾">ලිපි ප්‍රවර්ග ▾</button>
            <div class="dropdown-menu">
              <a href="category.html?cat=buddhism"><span>☸️ බුද්ධ ශාසනය හා දර්ශනය</span><span class="badge gold">100</span></a>
              <a href="category.html?cat=history"><span>🏛️ ශ්‍රී ලංකා ඉතිහාසය</span><span class="badge">100</span></a>
              <a href="category.html?cat=war"><span>⚔️ යුද ඉතිහාසය</span><span class="badge">100</span></a>
              <a href="category.html?cat=heroes"><span>🦁 ජාතික වීරයෝ</span><span class="badge">100</span></a>
              <a href="category.html?cat=heritage"><span>🪔 සංස්කෘතික උරුමය</span><span class="badge">100</span></a>
              <a href="category.html?cat=coexistence"><span>🤝 සහජීවනය හා සමගිය</span><span class="badge">100</span></a>
              <a href="category.html?cat=politics"><span>⚖️ දේශපාලනය & ආර්ථිකය</span><span class="badge">100</span></a>
            </div>
          </div>

          <div class="nav-item">
            <button class="nav-link ${(isActive('map.html') || isActive('heritage-map.html') || isActive('economy.html')) ? 'active' : ''}" data-si="සිතියම් & දත්ත ▾" data-en="Maps & Data ▾" data-ta="வரைபடங்கள் ▾">සිතියම් & දත්ත ▾</button>
            <div class="dropdown-menu">
              <a href="heritage-map.html"><span>🧭 Google Maps පූජනීය ස්ථාන</span><span class="badge gold">30+</span></a>
              <a href="map.html"><span>🗺️ දිස්ත්‍රික් සාමාජික සිතියම</span><span class="badge violet">Live</span></a>
              <a href="economy.html"><span>📊 ආර්ථික දර්ශක (2022–2025)</span><span class="badge">ADB</span></a>
              <a href="timeline.html"><span>⏳ ඓතිහාසික කාලරේඛාව</span><span class="badge">Era</span></a>
            </div>
          </div>

          <div class="nav-item">
            <button class="nav-link ${(isActive('chat.html') || isActive('events.html') || isActive('quiz.html') || isActive('member-card.html')) ? 'active' : ''}" data-si="ප්‍රජාව & සේවා ▾" data-en="Community ▾" data-ta="சமூகம் ▾">ප්‍රජාව & සේවා ▾</button>
            <div class="dropdown-menu">
              <a href="chat.html"><span>💬 පොදු & 🔒 Private Chat</span><span class="badge violet">Live</span></a>
              <a href="events.html"><span>📅 උත්සව දින දර්ශනය</span><span class="badge gold">Live</span></a>
              <a href="member-card.html"><span>🪪 Digital සාමාජික කාඩ්පත</span><span class="badge">PNG</span></a>
              <a href="quiz.html"><span>🏆 ඉතිහාස ප්‍රශ්නාවලිය</span><span class="badge">Quiz</span></a>
              <a href="wisdom.html"><span>💎 දිනපතා ප්‍රඥා වදන්</span><span class="badge">Share</span></a>
            </div>
          </div>

          <div class="nav-item">
            <button class="nav-link ${(isActive('media.html') || isActive('gallery.html')) ? 'active' : ''}" data-si="මාධ්‍ය ▾" data-en="Media ▾" data-ta="ஊடகம் ▾">මාධ්‍ය ▾</button>
            <div class="dropdown-menu">
              <a href="media.html"><span>🎬 YouTube වාර්තාමය වීඩියෝ</span></a>
              <a href="gallery.html"><span>📸 ඡායාරූප ගැලරිය</span></a>
            </div>
          </div>

          <div class="nav-item">
            <button class="nav-link ${(isActive('about.html') || isActive('rti.html') || isActive('contact.html')) ? 'active' : ''}" data-si="ආයතනය ▾" data-en="About ▾" data-ta="எங்களைப்பற்றி ▾">ආයතනය ▾</button>
            <div class="dropdown-menu">
              <a href="index.html#vision"><span>✨ දැක්ම & මෙහෙවර</span></a>
              <a href="about.html"><span>📜 අප ගැන (About)</span></a>
              <a href="rti.html"><span>⚖️ RTI තොරතුරු පනත</span></a>
              <a href="contact.html"><span>✉️ සම්බන්ධ වන්න / Volunteer</span></a>
            </div>
          </div>
        </nav>

        <div class="header-actions">
          <button class="pill-btn" id="quickCalBtn" title="Events Calendar Popup">📅 <span class="hide-sm" data-si="දින දර්ශනය" data-en="Calendar" data-ta="நாட்காட்டி">දින දර්ශනය</span></button>
          <button class="pill-btn" id="searchOpenBtn" title="Search (Ctrl+K)">🔍</button>
          <button class="pill-btn primary auth-open-btn">✨ ලියාපදිංචි වන්න</button>
          <button class="pill-btn mobile-toggle" id="mobileMenuBtn">☰</button>
        </div>
      </div>
    `;
    document.body.prepend(header);

    // Live Sri Lanka Clock
    const clockEl = document.getElementById('slClock');
    if (clockEl) {
      const tick = () => {
        try {
          clockEl.textContent = '• ' + new Date().toLocaleString('en-LK', { timeZone: 'Asia/Colombo', dateStyle: 'medium', timeStyle: 'short' });
        } catch (_) {}
      };
      tick(); setInterval(tick, 30000);
    }

    // Mobile Slide-out Drawer
    const drawerBg = document.createElement('div');
    drawerBg.className = 'drawer-bg';
    drawerBg.id = 'mobileDrawerBg';
    drawerBg.innerHTML = `
      <div class="drawer">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <b>🧭 අවධිය — සම්පූර්ණ මෙනුව</b>
          <button class="pill-btn" id="drawerCloseBtn">✕</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button class="pill-btn theme-toggle-btn notranslate">☀️ Light</button>
          <div class="lang-group notranslate">
            <button class="lang-opt" data-lang="si">සිං</button>
            <button class="lang-opt" data-lang="en">EN</button>
            <button class="lang-opt" data-lang="ta">தமி</button>
          </div>
        </div>
        <a href="index.html">🏠 මුල් පිටුව</a>
        <a href="index.html#vision">✨ දැක්ම, මෙහෙවර & අරමුණු</a>
        <a href="category.html?cat=buddhism">📚 ලිපි ප්‍රවර්ග 7 (මාතෘකා 700)</a>
        <a href="heritage-map.html">🧭 Google Maps පූජනීය ස්ථාන (30+)</a>
        <a href="map.html">🗺️ දිස්ත්‍රික් සාමාජික සිතියම (Live)</a>
        <a href="chat.html">💬 පොදු & 🔒 Private Chat</a>
        <a href="events.html">📅 උත්සව දින දර්ශනය (Live)</a>
        <a href="economy.html">📊 ආර්ථික දර්ශක (2022–2025)</a>
        <a href="media.html">🎬 YouTube & මාධ්‍ය Hub</a>
        <a href="gallery.html">📸 ඡායාරූප ගැලරිය</a>
        <a href="timeline.html">⏳ ඓතිහාසික කාලරේඛාව</a>
        <a href="quiz.html">🏆 ඉතිහාස ප්‍රශ්නාවලිය</a>
        <a href="member-card.html">🪪 Digital සාමාජික කාඩ්පත</a>
        <a href="wisdom.html">💎 දිනපතා ප්‍රඥා වදන්</a>
        <a href="about.html">📜 අප ගැන (About)</a>
        <a href="rti.html">⚖️ RTI තොරතුරු පනත</a>
        <a href="contact.html">✉️ සම්බන්ධ වන්න / Volunteer</a>
        <a class="pill-btn wa" href="${waShareSite}" target="_blank" rel="noopener" style="text-align:center;">📲 WhatsApp වල Share කරන්න</a>
      </div>
    `;
    document.body.appendChild(drawerBg);

    // Grand 4-Column Portal Footer
    if (!document.querySelector('.mega-footer')) {
      const oldF = document.querySelector('footer.footer');
      if (oldF) oldF.remove();
      const ft = document.createElement('footer');
      ft.className = 'mega-footer';
      ft.innerHTML = `
        <div class="mega-footer-grid">
          <div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">
              <img src="assets/logo.jpg" alt="අවධිය" style="width:44px;height:44px;border-radius:50%;border:2px solid var(--gold);" />
              <div>
                <div style="font-size:20px;font-weight:800;">අවධිය</div>
                <div class="notranslate" style="font-size:11px;color:var(--gold-bright);letter-spacing:1px;font-weight:700;">AWADHIYA.ONLINE</div>
              </div>
            </div>
            <p style="font-size:13.5px;color:var(--muted);line-height:1.7;margin:0 0 14px;">
              ශ්‍රී ලාංකේය බුද්ධ දර්ශනය, වසර 2,500+ ඉතිහාසය, සංස්කෘතික උරුමය, ආර්ථික දත්ත සහ සියලු ප්‍රජාවන් අතර සහජීවනය වෙනුවෙන් කැපවුණු නිදහස් ඩිජිටල් ජාතික වේදිකාව.
            </p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a class="pill-btn wa" href="${waShareSite}" target="_blank" rel="noopener">📲 WhatsApp Share</a>
              <button class="pill-btn primary auth-open-btn">✨ ලියාපදිංචි වන්න</button>
            </div>
          </div>
          <div>
            <h4>දැනුම් ප්‍රවර්ග 7</h4>
            <ul>
              <li><a href="category.html?cat=buddhism">බුද්ධ ශාසනය හා දර්ශනය</a></li>
              <li><a href="category.html?cat=history">ශ්‍රී ලංකා ඉතිහාසය</a></li>
              <li><a href="category.html?cat=war">යුද ඉතිහාසය</a></li>
              <li><a href="category.html?cat=heroes">ජාතික වීරයෝ</a></li>
              <li><a href="category.html?cat=heritage">සංස්කෘතික උරුමය</a></li>
              <li><a href="category.html?cat=coexistence">සහජීවනය හා සමගිය</a></li>
              <li><a href="category.html?cat=politics">දේශපාලනය & ආර්ථිකය</a></li>
            </ul>
          </div>
          <div>
            <h4>සිතියම්, ප්‍රජාව & දත්ත</h4>
            <ul>
              <li><a href="heritage-map.html">Google Maps පූජනීය ස්ථාන</a></li>
              <li><a href="map.html">දිස්ත්‍රික් සාමාජික සිතියම</a></li>
              <li><a href="chat.html">පොදු & 🔒 Private Chat</a></li>
              <li><a href="events.html">උත්සව හා සිදුවීම් දින දර්ශනය</a></li>
              <li><a href="economy.html">ආර්ථික දර්ශක (2022–2025)</a></li>
              <li><a href="timeline.html">ඓතිහාසික කාලරේඛාව</a></li>
              <li><a href="quiz.html">ඉතිහාස ප්‍රශ්නාවලිය</a></li>
            </ul>
          </div>
          <div>
            <h4>මාධ්‍ය & ආයතනය</h4>
            <ul>
              <li><a href="media.html">YouTube වාර්තාමය මාධ්‍ය</a></li>
              <li><a href="gallery.html">ඡායාරූප ගැලරිය</a></li>
              <li><a href="member-card.html">Digital සාමාජික කාඩ්පත</a></li>
              <li><a href="wisdom.html">දිනපතා ප්‍රඥා වදන්</a></li>
              <li><a href="about.html">අප ගැන (About)</a></li>
              <li><a href="rti.html">RTI තොරතුරු පනත</a></li>
              <li><a href="contact.html">සම්බන්ධ වන්න / Volunteer</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026–2027 awadhiya.online — සියලු හිමිකම් ඇවිරිණි.</span>
          <span class="notranslate">100% Free Open Knowledge Portal • Light & Dark Mode • SI / EN / TA</span>
        </div>
      `;
      document.body.appendChild(ft);
    }

    // ===== GLOBAL POPUP CALENDAR & EVENT CREATOR + WHATSAPP BROADCAST =====
    const calModal = document.createElement('div');
    calModal.className = 'modal-bg';
    calModal.id = 'awQuickCalModal';
    calModal.innerHTML = `
      <div class="modal-card" style="max-width:780px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
          <div>
            <h3 style="margin:0;">📅 උත්සව දින දර්ශනය & WhatsApp ආරාධනා</h3>
            <div style="font-size:12px;color:var(--muted);">අලුත් Event එකක් දාපු ගමන් Supabase Live DB එකට save වී WhatsApp හරහා බෙදාහැරිය හැක.</div>
          </div>
          <div style="display:flex;gap:6px;">
            <a class="pill-btn" href="events.html">සම්පූර්ණ පිටුව ↗</a>
            <button class="pill-btn" id="qCalClose">✕</button>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;" class="qcal-grid">
          <div style="display:flex;flex-direction:column;gap:8px;padding:14px;border-radius:18px;background:var(--surface-soft);border:1px solid var(--border);">
            <b style="font-size:14px;">＋ නව Event එකක් එකතු කරන්න</b>
            <input class="search-input" id="qEvTitle" placeholder="උත්සවයේ නම (උදා: කුරුණෑගල උරුම හමුව)" />
            <input class="search-input" id="qEvDate" type="date" />
            <input class="search-input" id="qEvLoc" placeholder="ස්ථානය (උදා: මහනුවර / Online)" />
            <textarea class="search-input" id="qEvDesc" rows="2" placeholder="විස්තරය..."></textarea>
            <button class="pill-btn gold" id="qEvAddBtn" style="justify-content:center;">✅ Event එක පළ කරන්න (Live)</button>
          </div>
          <div>
            <b style="font-size:14px;display:block;margin-bottom:8px;">ඉදිරි සිදුවීම් (WhatsApp Share සමඟ)</b>
            <div id="qEvList" style="display:flex;flex-direction:column;gap:8px;max-height:310px;overflow-y:auto;"></div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(calModal);

    // ===== SPOTLIGHT SEARCH MODAL =====
    const sModal = document.createElement('div');
    sModal.className = 'modal-bg';
    sModal.id = 'awSearchModal';
    sModal.innerHTML = `
      <div class="modal-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <b style="font-size:17px;">🔍 සම්පූර්ණ සෙවුම (ලිපි & මාතෘකා 700)</b>
          <button class="pill-btn" id="searchCloseBtn">✕</button>
        </div>
        <input class="search-input" id="awSearchInput" type="text" placeholder="උදා: මිහිඳු, සීගිරිය, මුල්ලේරියාව, කැප්පෙටිපොළ, ආර්ථිකය..." />
        <div id="awSearchResults" style="margin-top:12px;"></div>
      </div>
    `;
    document.body.appendChild(sModal);

    // ===== ZERO-SMTP FREE MAGIC LINK EMAIL AUTH MODAL =====
    const aModal = document.createElement('div');
    aModal.className = 'modal-bg';
    aModal.id = 'awAuthModal';
    aModal.innerHTML = `
      <div class="modal-card" style="max-width:480px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <div>
            <h3 style="margin:0;">🔐 අවධිය නොමිලේ පිවිසුම</h3>
            <div style="font-size:11.5px;color:var(--cyan);font-weight:600;">1-Click Verified Email Magic Link</div>
          </div>
          <button class="pill-btn" id="authCloseBtn">✕</button>
        </div>

        <div id="otpStep1" style="display:flex;flex-direction:column;gap:10px;">
          <p style="font-size:13px;color:var(--muted);margin:0 0 4px;line-height:1.6;">
            ඔබේ Email එකට එන <b>"Confirm your email address"</b> link එක <b>එක පාරක් click</b> කරපු ගමන් කෙලින්ම ලියාපදිංචි වී <b>සජීවී සිතියමට</b> එක්විය හැක.
          </p>
          <input class="search-input" id="regName" placeholder="ඔබේ නම (උදා: අවිශ්ක)" />
          <input class="search-input" id="regEmail" type="email" placeholder="ඔබේ Email ලිපිනය (උදා: name@gmail.com)" />
          <select class="search-input" id="regDistrict">
            <option>කොළඹ (Colombo)</option><option>ගම්පහ (Gampaha)</option><option>මහනුවර (Kandy)</option>
            <option>කුරුණෑගල (Kurunegala)</option><option>මාතලේ (Matale)</option><option>දඹුල්ල (Dambulla)</option>
            <option>ගාල්ල (Galle)</option><option>මාතර (Matara)</option><option>අනුරාධපුර (Anuradhapura)</option>
            <option>යාපනය (Jaffna)</option><option>මඩකලපුව (Batticaloa)</option><option>ත්‍රිකුණාමලය (Trincomalee)</option>
            <option>බදුල්ල (Badulla)</option><option>රත්නපුර (Ratnapura)</option><option>කෑගල්ල (Kegalle)</option>
            <option>පුත්තලම (Puttalam)</option><option>කළුතර (Kalutara)</option><option>නුවරඑළිය (Nuwara Eliya)</option>
            <option>හම්බන්තොට (Hambantota)</option><option>අම්පාර (Ampara)</option><option>මොණරාගල (Monaragala)</option>
            <option>වවුනියාව (Vavuniya)</option><option>මන්නාරම (Mannar)</option><option>කිලිනොච්චි (Kilinochchi)</option>
            <option>මුලතිව් (Mullaitivu)</option>
          </select>
          <select class="search-input" id="regRole">
            <option>පාඨකයා / ගවේෂකයා</option>
            <option>ලේඛකයා / පර්යේෂකයා</option>
            <option>ස්වේච්ඡා සේවකයා</option>
            <option>ශිෂ්‍යයා</option>
          </select>
          <div id="otpStatus1" style="font-size:12.5px;color:var(--gold-bright);display:none;"></div>
          <div style="display:flex;gap:8px;margin-top:4px;">
            <button class="pill-btn primary" id="regSendOtpBtn" style="flex:1;justify-content:center;padding:12px;">📧 Login Link එක Email එකට යවන්න</button>
            <button class="pill-btn" id="regLogoutBtn" style="display:none;">ඉවත් වන්න</button>
          </div>
          <a class="pill-btn wa" id="regWaJoin" target="_blank" rel="noopener" href="${waShareSite}" style="justify-content:center;">📲 WhatsApp වලින් මිතුරන්ට දන්වන්න</a>
        </div>

        <div id="otpStep2" style="display:none;flex-direction:column;gap:12px;text-align:center;">
          <div style="font-size:44px;line-height:1;">📨</div>
          <h4 style="margin:0;color:var(--gold-bright);">ඔබේ Email එක පරීක්ෂා කරන්න!</h4>
          <div style="padding:14px;border-radius:14px;background:rgba(34,211,238,0.1);border:1px solid rgba(34,211,238,0.35);font-size:13.5px;line-height:1.7;">
            <b id="otpSentEmailLabel"></b> වෙත තහවුරු කිරීමේ Link එක යැව්වා.<br>
            Gmail / Inbox එකේ තියෙන <b>"Confirm your email address"</b> link එක <b>click</b> කරන්න — එතකොට කෙලින්ම Auto-Login වෙනවා!
          </div>
          <div style="font-size:12px;color:var(--muted);">Email එක පේන්න නැත්නම් Spam / Promotions folder එකත් බලන්න.</div>
          <div style="display:flex;justify-content:space-between;gap:8px;">
            <button class="pill-btn" id="otpBackBtn" style="flex:1;justify-content:center;">← ආපසු</button>
            <button class="pill-btn gold" id="otpResendBtn" style="flex:1;justify-content:center;">🔄 Link එක නැවත යවන්න</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(aModal);

    // ===== WIRE EVENTS =====
    document.querySelectorAll('.theme-toggle-btn').forEach(b => b.addEventListener('click', () => {
      const next = getTheme() === 'light' ? 'dark' : 'light';
      applyTheme(next);
      awToast(next === 'light' ? '☀️ Light Mode සක්‍රීය කළා' : '🌙 Dark Mode සක්‍රීය කළා');
    }));
    document.querySelectorAll('.lang-opt').forEach(b => b.addEventListener('click', () => {
      const target = b.dataset.lang;
      awToast(target === 'en' ? '🌐 Translating full site to English...' : target === 'ta' ? '🌐 முழு தளத்தையும் தமிழுக்கு மாற்றுகிறது...' : '🌐 සිංහල භාෂාවට මාරු වෙමින්...');
      applyLang(target, true);
    }));

    // Mobile drawer
    document.getElementById('mobileMenuBtn').addEventListener('click', () => drawerBg.classList.add('open'));
    document.getElementById('drawerCloseBtn').addEventListener('click', () => drawerBg.classList.remove('open'));
    drawerBg.addEventListener('click', e => { if (e.target === drawerBg) drawerBg.classList.remove('open'); });

    // Quick Calendar Popup
    async function loadQuickEvents() {
      const box = document.getElementById('qEvList');
      let list = [];
      try {
        if (window.awDB) {
          const rows = await window.awDB.getEvents();
          if (Array.isArray(rows) && rows.length) list = rows.map(r => ({ title: r.title, date: r.event_date, loc: r.location, desc: r.description }));
        }
      } catch (_) {}
      if (!list.length) {
        list = [
          { title: 'අවධිය ඩිජිටල් උරුම සංවාදය — Online', date: '2026-12-28', loc: 'YouTube Live', desc: 'මාතෘකා 700 සැලැස්ම විවෘත සාකච්ඡාව.' },
          { title: 'නව වසරේ සහජීවන දේශනය', date: '2027-01-03', loc: 'කොළඹ / Live', desc: 'සියලු ප්‍රජාවන් අතර සාමකාමී අවබෝධය.' }
        ];
      }
      box.innerHTML = list.map(ev => {
        const waTxt = `📅 *${ev.title}*\n🗓 දිනය: ${ev.date}\n📍 ස්ථානය: ${ev.loc}\n${ev.desc || ''}\n\nවැඩි විස්තර: https://awadhiya.online/events.html`;
        return `<div style="padding:12px;border-radius:14px;background:var(--surface-soft);border:1px solid var(--border);">
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
            <b style="font-size:13.5px;">${ev.title}</b>
            <span class="badge gold">${ev.date}</span>
          </div>
          <div style="font-size:12px;color:var(--muted);margin:4px 0 8px;">📍 ${ev.loc}</div>
          <a class="pill-btn wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(waTxt)}" style="padding:4px 10px;font-size:11px;">📲 WhatsApp යවන්න</a>
        </div>`;
      }).join('');
    }
    window.awOpenCalendar = function () {
      document.getElementById('qEvDate').value = new Date().toISOString().slice(0, 10);
      calModal.classList.add('open');
      loadQuickEvents();
    };
    document.getElementById('quickCalBtn').addEventListener('click', window.awOpenCalendar);
    document.getElementById('qCalClose').addEventListener('click', () => calModal.classList.remove('open'));
    calModal.addEventListener('click', e => { if (e.target === calModal) calModal.classList.remove('open'); });
    document.getElementById('qEvAddBtn').addEventListener('click', async () => {
      if (!window.awRequireAuth(() => document.getElementById('qEvAddBtn').click())) return;
      const title = (document.getElementById('qEvTitle').value || '').trim();
      const date = document.getElementById('qEvDate').value;
      const loc = (document.getElementById('qEvLoc').value || '').trim() || 'ශ්‍රී ලංකාව';
      const desc = (document.getElementById('qEvDesc').value || '').trim();
      if (!title || !date) { awToast('උත්සවයේ නම සහ දිනය ඇතුළත් කරන්න'); return; }
      if (window.awDB) { try { await window.awDB.addEvent(title, date, 'ප්‍රජා වැඩසටහන්', loc, desc); } catch (_) {} }
      document.getElementById('qEvTitle').value = '';
      document.getElementById('qEvDesc').value = '';
      loadQuickEvents();
      awToast('Event එක Live දින දර්ශනයට එකතු කළා!');
    });

    // Search modal
    const openSearch = () => { sModal.classList.add('open'); setTimeout(() => document.getElementById('awSearchInput').focus(), 60); loadSearchIndex(); };
    document.getElementById('searchOpenBtn').addEventListener('click', openSearch);
    document.getElementById('searchCloseBtn').addEventListener('click', () => sModal.classList.remove('open'));
    sModal.addEventListener('click', e => { if (e.target === sModal) sModal.classList.remove('open'); });
    document.getElementById('awSearchInput').addEventListener('input', e => renderSearch(e.target.value));

    // ===== MAGIC LINK 1-CLICK AUTH FLOW + AUTO-LOGIN ON RETURN =====
    window.__pendingAuthCb = null;
    let pendingProfile = null;

    window.awRequireAuth = function (cb) {
      const u = getUser();
      if (u && u.name) { if (cb) cb(u); return true; }
      window.__pendingAuthCb = cb || null;
      openAuth();
      awToast('මෙම පහසුකම සඳහා Email Link එකෙන් නොමිලේ Login වන්න');
      return false;
    };

    const showOtpStep = (step) => {
      document.getElementById('otpStep1').style.display = step === 1 ? 'flex' : 'none';
      document.getElementById('otpStep2').style.display = step === 2 ? 'flex' : 'none';
    };

    const openAuth = () => {
      const u = getUser();
      document.getElementById('regName').value = u ? u.name : '';
      document.getElementById('regEmail').value = u ? (u.email || '') : '';
      if (u && u.district) document.getElementById('regDistrict').value = u.district;
      if (u && u.role) document.getElementById('regRole').value = u.role;
      document.getElementById('regLogoutBtn').style.display = u ? 'inline-flex' : 'none';
      document.getElementById('otpStatus1').style.display = 'none';
      showOtpStep(1);
      aModal.classList.add('open');
    };
    document.querySelectorAll('.auth-open-btn').forEach(b => b.addEventListener('click', openAuth));
    document.getElementById('authCloseBtn').addEventListener('click', () => aModal.classList.remove('open'));
    aModal.addEventListener('click', e => { if (e.target === aModal) aModal.classList.remove('open'); });

    async function sendMagicLinkNow() {
      const name = (document.getElementById('regName').value || '').trim();
      const email = (document.getElementById('regEmail').value || '').trim();
      const st1 = document.getElementById('otpStatus1');
      if (!name) { awToast('කරුණාකර ඔබේ නම ඇතුළත් කරන්න'); return; }
      if (!email || !email.includes('@')) { awToast('කරුණාකර නිවැරදි Email ලිපිනයක් ඇතුළත් කරන්න'); return; }

      pendingProfile = {
        name: name.slice(0, 26),
        email,
        district: document.getElementById('regDistrict').value,
        role: document.getElementById('regRole').value
      };
      localStorage.setItem('aw_pending_profile', JSON.stringify(pendingProfile));

      const btn = document.getElementById('regSendOtpBtn');
      btn.disabled = true;
      btn.textContent = '⏳ Link එක යවමින් පවතී...';
      st1.style.display = 'none';

      try {
        if (!window.awDB || !window.awDB.sendMagicLink) throw new Error('Database client loading...');
        const returnUrl = location.origin + location.pathname + location.search;
        await window.awDB.sendMagicLink(email, pendingProfile, returnUrl);
        document.getElementById('otpSentEmailLabel').textContent = email;
        showOtpStep(2);
        awToast('📨 Login Link එක ඔබේ Email එකට යැව්වා!');
      } catch (err) {
        st1.textContent = '⚠️ ' + (err.message || 'Link එක යැවීමේ දෝෂයක්. මොහොතකින් නැවත උත්සාහ කරන්න.');
        st1.style.display = 'block';
      } finally {
        btn.disabled = false;
        btn.textContent = '📧 Login Link එක Email එකට යවන්න';
      }
    }

    document.getElementById('regSendOtpBtn').addEventListener('click', sendMagicLinkNow);
    document.getElementById('otpResendBtn').addEventListener('click', sendMagicLinkNow);
    document.getElementById('otpBackBtn').addEventListener('click', () => showOtpStep(1));

    // Handle redirect back from Supabase Magic Link (#access_token=...)
    async function handleMagicLinkReturn() {
      const hash = location.hash || '';
      if (!hash.includes('access_token=')) return;
      const params = new URLSearchParams(hash.replace(/^#/, ''));
      const token = params.get('access_token');
      if (!token) return;
      // Wait briefly if supa.js is still loading
      for (let i = 0; i < 15 && (!window.awDB || !window.awDB.getAuthUser); i++) {
        await new Promise(r => setTimeout(r, 120));
      }
      try {
        const authUser = await window.awDB.getAuthUser(token);
        const draft = JSON.parse(localStorage.getItem('aw_pending_profile') || 'null') || {};
        const meta = (authUser && authUser.user_metadata) || {};
        const email = (authUser && authUser.email) || draft.email || '';
        const name = (meta.name || draft.name || (email ? email.split('@')[0] : 'සාමාජිකයා')).slice(0, 26);
        const district = meta.district || draft.district || 'කොළඹ (Colombo)';
        const role = meta.role || draft.role || 'පාඨකයා / ගවේෂකයා';
        const u = { name, email, district, role, verified: true, joinedAt: new Date().toISOString() };
        localStorage.setItem('aw_member', JSON.stringify(u));
        localStorage.setItem('aw_chat_user', u.name);
        localStorage.setItem('aw_chat_dist', u.district.split(' ')[0]);
        localStorage.removeItem('aw_pending_profile');
        if (window.awDB && window.awDB.addMember) {
          const distEn = (u.district.match(/\(([^)]+)\)/) || [null, u.district.split(' ')[0]])[1];
          window.awDB.addMember(u.name, distEn, u.role).catch(() => {});
        }
        history.replaceState(null, '', location.pathname + location.search);
        updateAuthUI();
        awToast(`✅ ආයුබෝවන් ${u.name}! Email තහවුරු වී සාර්ථකව Login වුණා!`);
      } catch (_) {}
    }
    handleMagicLinkReturn();

    document.getElementById('regLogoutBtn').addEventListener('click', () => {
      localStorage.removeItem('aw_member'); updateAuthUI(); aModal.classList.remove('open'); awToast('ඉවත් වුණා.');
    });

    document.addEventListener('keydown', e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
      if (e.key === 'Escape') { sModal.classList.remove('open'); aModal.classList.remove('open'); calModal.classList.remove('open'); drawerBg.classList.remove('open'); }
    });

    applyTheme(getTheme());
    applyLang(getLang(), false);
    updateAuthUI();
  }

  let __searchIndex = null;
  async function loadSearchIndex() {
    if (__searchIndex) { renderSearch(document.getElementById('awSearchInput').value); return; }
    const items = [
      { title: '🧭 Google Maps පූජනීය ස්ථාන (30+)', sub: 'පිටුව', href: 'heritage-map.html', type: 'page' },
      { title: '🗺️ දිස්ත්‍රික් සාමාජික සිතියම (Live)', sub: 'පිටුව', href: 'map.html', type: 'page' },
      { title: '💬 පොදු & 🔒 Private Chat', sub: 'පිටුව', href: 'chat.html', type: 'page' },
      { title: '📅 උත්සව දින දර්ශනය', sub: 'පිටුව', href: 'events.html', type: 'page' },
      { title: '📊 ආර්ථික දර්ශක (2022–2025)', sub: 'පිටුව', href: 'economy.html', type: 'page' },
      { title: '⏳ ඓතිහාසික කාලරේඛාව', sub: 'පිටුව', href: 'timeline.html', type: 'page' },
      { title: '🏆 ඉතිහාස ප්‍රශ්නාවලිය', sub: 'පිටුව', href: 'quiz.html', type: 'page' },
      { title: '🪪 Digital සාමාජික කාඩ්පත', sub: 'පිටුව', href: 'member-card.html', type: 'page' }
    ];
    try {
      const r = await fetch('data/roadmap.json');
      if (r.ok) {
        const data = await r.json();
        Object.keys(data).forEach(cat => (data[cat] || []).forEach((t, i) => items.push({ title: t, sub: `${CAT_LABELS[cat]} • #${i+1}`, href: `category.html?cat=${cat}&tab=roadmap`, type: 'roadmap' })));
      }
    } catch (_) {}
    __searchIndex = items;
    renderSearch(document.getElementById('awSearchInput').value);
  }

  function renderSearch(q) {
    const box = document.getElementById('awSearchResults');
    if (!box || !__searchIndex) return;
    const term = (q || '').trim().toLowerCase();
    const hits = term ? __searchIndex.filter(it => (it.title + ' ' + it.sub).toLowerCase().includes(term)).slice(0, 14) : __searchIndex.slice(0, 10);
    box.innerHTML = hits.length ? hits.map(h => `
      <a class="search-hit" href="${h.href}">
        <div><div style="font-weight:600;font-size:14px;">${h.title}</div><div style="font-size:12px;color:var(--muted);">${h.sub}</div></div>
        <span class="badge ${h.type === 'roadmap' ? 'violet' : 'gold'}">${h.type === 'roadmap' ? 'මාතෘකාව' : 'යන්න'}</span>
      </a>`).join('') : '<div style="color:var(--muted);padding:12px;">ගැළපෙන ප්‍රතිඵල නැත.</div>';
  }

  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in-view')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
    }), { threshold: 0.08 });
    els.forEach(el => io.observe(el));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { mountHeaderAndFooter(); initReveal(); });
  else { mountHeaderAndFooter(); initReveal(); }
})();
