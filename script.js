(function () {
  const html = document.documentElement;
  const langBtns = document.querySelectorAll('[data-lang-btn]');
  const themeToggle = document.getElementById('themeToggle');
  const heroCvLink = document.getElementById('heroCvLink');
  const footerCvLink = document.getElementById('footerCvLink');
  const copyBtns = document.querySelectorAll('.copy-btn');
  const toast = document.getElementById('toast');
  const progressEl = document.getElementById('readingProgress');
  const backTopBtn = document.getElementById('backTop');

  let currentLang = localStorage.getItem('afy_editorial_lang') || 'en';
  let currentShippedFilter = 'all';
  let toastTimer = null;

  // Data-driven list of additional shipped public projects (easy to add/edit)
  const SHIPPED_PROJECTS = [
    {
      id: 'kacirmaz',
      category: 'tools',
      featured: true,
      badge: { en: 'Offline PWA · Turkish NLP', tr: 'Çevrimdışı PWA · Türkçe NLP' },
      metric: { en: 'Zero-server · Automated Eval Suite', tr: 'Sunucusuz · Test & Ölçüm Paketi' },
      title: { en: 'Kaçırmaz — Exam Summary & Audit Engine', tr: 'Kaçırmaz — Sınav Özeti ve Denetim Uygulaması' },
      desc: {
        en: 'Offline-first study app (PWA & Android APK) parsing PDF, DOCX, PPTX, and Markdown into trackable study units—definitions, formulas, dates, and exceptions—with Turkish İ/ı handling, a Summary Auditor that flags missing concepts or hallucinated numbers in LLM summaries, SM-2 spaced repetition, and Anki export.',
        tr: 'Vize/final çalışması için hesap ve sunucu gerektirmeden çevrimdışı çalışan PWA ve Android uygulaması. PDF, DOCX, PPTX ve Markdown notlarını tanım, formül, tarih ve istisna birimlerine ayırır; yapay zekâ özetlerindeki eksik veya uydurma sayı/bilgileri yakalayan Özet Denetçisi, SM-2 aralıklı tekrar ve Anki dışa aktarımı içerir.'
      },
      stack: 'JavaScript, PDF.js, Turkish NLP, SM-2, PWA, Android APK',
      demoUrl: 'https://ahmetyakan43.github.io/kacirmaz/',
      repoUrl: 'https://github.com/Ahmetyakan43/kacirmaz'
    },
    {
      id: 'vitrin',
      category: 'tools',
      featured: false,
      badge: { en: 'Product · PWA & Android APK', tr: 'Ürün · PWA & Android APK' },
      metric: { en: 'QR Menus · Digital Invitations', tr: 'QR Menü · Dijital Davetiye' },
      title: { en: 'Vitrin — Local Business Digital Studio', tr: 'Vitrin — Esnaf İçin Dijital Vitrin Stüdyosu' },
      desc: {
        en: 'Offline-first mobile studio helping local cafes, barbers, bakeries, and event organizers build QR menus, digital invitations, loyalty cards, and printable A4 QR stands with automated static publishing.',
        tr: 'Kafe, berber, pastane ve işletmeler için QR menü, dijital davetiye, sadakat kartı ve yazdırılabilir A4 QR standı üreten çevrimdışı mobil stüdyo ve otomatik statik yayın akışı.'
      },
      stack: 'JavaScript, HTML/CSS, QR Generator, PWA, Node Build',
      demoUrl: 'https://ahmetyakan43.github.io/vitrin/',
      repoUrl: 'https://github.com/Ahmetyakan43/vitrin'
    },
    {
      id: 'kutahya-ejderha',
      category: 'games',
      featured: false,
      badge: { en: '3D WebGL · Real Geospatial Data', tr: '3B WebGL · Gerçek Harita Verisi' },
      metric: { en: 'OpenStreetMap · Kütahya Terrain', tr: 'OpenStreetMap · Kütahya Arazisi' },
      title: { en: 'Kütahya Ejderhası — 3D City Flight Game', tr: 'Kütahya Ejderhası — 3B Şehir Uçuş Oyunu' },
      desc: {
        en: '3D dragon flight game built in Three.js over real OpenStreetMap roads, terrain, and landmarks of Kütahya city center—flying a tile-patterned dragon across Kütahya Castle, Clock Tower, and Porsuk River.',
        tr: 'Kütahya şehir merkezinin gerçek OpenStreetMap harita, arazi ve simge yapı verileri (Kütahya Kalesi, Saat Kulesi, Porsuk Çayı) üzerine Three.js ile kurulmuş 3 boyutlu ejderha uçuş oyunu.'
      },
      stack: 'Three.js, WebGL, JavaScript, OSM/GeoJSON, Python Build',
      demoUrl: 'https://ahmetyakan43.github.io/kutahya-ejderha/',
      repoUrl: 'https://github.com/Ahmetyakan43/kutahya-ejderha'
    },
    {
      id: 'neon-abyss',
      category: 'games',
      featured: false,
      badge: { en: 'HTML5 Canvas · Mobile-First', tr: 'HTML5 Canvas · Mobil Öncelikli' },
      metric: { en: '6 Ships · 29 Upgrades · 5 Bosses', tr: '6 Gemi · 29 Geliştirme · 5 Boss' },
      title: { en: 'NEON ABYSS — Twin-Stick Roguelite', tr: 'NEON ABYSS — Neon Twin-Stick Roguelite' },
      desc: {
        en: 'Fast arcade roguelite survivor built for mobile touch controls (auto-aim, haptics) as well as keyboard and gamepad, featuring 6 ships, 29 evolutions, 5 bosses, daily challenges, and persistent hangar progression.',
        tr: 'Tek parmak mobil dokunmatik kontrol, klavye ve gamepad destekli hızlı arcade roguelite; 6 gemi, 29 geliştirme, 5 boss, günlük görevler ve kalıcı hangar ilerlemesi içerir.'
      },
      stack: 'HTML5 Canvas, JavaScript, Web Audio, PWA',
      demoUrl: 'https://ahmetyakan43.github.io/neon-abyss/',
      repoUrl: 'https://github.com/Ahmetyakan43/neon-abyss'
    },
    {
      id: 'prizma-blok',
      category: 'games',
      featured: false,
      badge: { en: 'Puzzle Game · Capacitor APK', tr: 'Bulmaca · Capacitor Android APK' },
      metric: { en: '8×8 Grid · Level & Endless Modes', tr: '8×8 Tahta · Bölüm & Sonsuz Mod' },
      title: { en: 'Prizma Blok — Offline Block Puzzle', tr: 'Prizma Blok — Çevrimdışı Blok Bulmaca' },
      desc: {
        en: 'Offline 8×8 drag-and-drop puzzle game packaged for both browser PWA and Android via Capacitor, featuring handcrafted obstacle/ice levels alongside an Endless high-score mode.',
        tr: 'Hem tarayıcı (PWA) hem Capacitor ile Android APK olarak paketlenen, duvar/buz/hamle sınırlı bölüm modu ve sonsuz mod içeren çevrimdışı 8×8 blok bulmaca oyunu.'
      },
      stack: 'JavaScript, HTML/CSS, Capacitor, PWA, Python Build',
      demoUrl: 'https://ahmetyakan43.github.io/prizma-blok/',
      repoUrl: 'https://github.com/Ahmetyakan43/prizma-blok'
    }
  ];

  const shippedGrid = document.getElementById('shippedGrid');
  const shippedFilterBtns = document.querySelectorAll('[data-shipped-filter]');

  function renderShippedProjects() {
    if (!shippedGrid) return;
    const filtered = currentShippedFilter === 'all'
      ? SHIPPED_PROJECTS
      : SHIPPED_PROJECTS.filter((p) => p.category === currentShippedFilter);

    const liveLabel = currentLang === 'tr' ? 'Canlı dene ↗' : 'Live demo ↗';

    shippedGrid.innerHTML = filtered.map((p) => {
      const spanClass = p.featured && currentShippedFilter === 'all' ? ' is-featured' : '';
      const links = [];
      if (p.demoUrl) {
        links.push(`<a href="${p.demoUrl}" target="_blank" rel="noopener">${liveLabel}</a>`);
      }
      if (p.repoUrl) {
        links.push(`<a href="${p.repoUrl}" target="_blank" rel="noopener">GitHub</a>`);
      }
      return `
        <article class="shipped-card${spanClass}">
          <div>
            <div class="sc-top">
              <span class="sc-badge">${p.badge[currentLang]}</span>
              <span class="sc-metric">${p.metric[currentLang]}</span>
            </div>
            <h4 class="sc-title">${p.title[currentLang]}</h4>
            <p class="sc-desc">${p.desc[currentLang]}</p>
          </div>
          <div class="sc-foot">
            <span class="sc-tags">${p.stack}</span>
            <div class="sc-links">${links.join('')}</div>
          </div>
        </article>
      `;
    }).join('');
  }

  shippedFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentShippedFilter = btn.getAttribute('data-shipped-filter') || 'all';
      shippedFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderShippedProjects();
    });
  });

  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2000);
  }

  // Theme Toggle
  function setTheme(theme) {
    const next = theme === 'dark' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    localStorage.setItem('afy_editorial_theme', next);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', next === 'dark' ? '#111312' : '#F5F2EC');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // Language Switch
  function setLang(lang) {
    currentLang = lang === 'tr' ? 'tr' : 'en';
    html.lang = currentLang;
    localStorage.setItem('afy_editorial_lang', currentLang);

    document.querySelectorAll('[data-en][data-tr]').forEach((el) => {
      el.textContent = el.getAttribute(`data-${currentLang}`);
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const cvHref = currentLang === 'tr'
      ? 'assets/Ahmet_Faruk_Yakan_CV.pdf'
      : 'assets/Ahmet_Faruk_Yakan_CV_EN.pdf';
    if (heroCvLink) heroCvLink.setAttribute('href', cvHref);
    if (footerCvLink) footerCvLink.setAttribute('href', cvHref);

    updateFraudDemo();
    updateNlpDemo();
    renderShippedProjects();
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang-btn')));
  });

  // Copy Email
  copyBtns.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-email') || 'hisareviahmet@gmail.com';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const tmp = document.createElement('textarea');
          tmp.value = email;
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand('copy');
          document.body.removeChild(tmp);
        }
        showToast(currentLang === 'tr' ? `${email} kopyalandı` : `${email} copied`);
      } catch (_) {
        window.location.href = `mailto:${email}`;
      }
    });
  });

  // Reading Progress & Back-to-Top
  function onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressEl && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      progressEl.style.width = `${pct}%`;
    }
    if (backTopBtn) {
      backTopBtn.hidden = scrollTop < 520;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backTopBtn) {
    backTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Subtle Scroll Reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Collapsible Project Demo Drawers
  document.querySelectorAll('.drawer-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-drawer-target');
      const drawer = targetId ? document.getElementById(targetId) : null;
      if (!drawer) return;
      const isOpen = !drawer.hidden;
      drawer.hidden = isOpen;
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // Mini Demo 1: Turkish Address Normalizer (TEKNOFEST Hepsiburada NLP)
  const nlpInput = document.getElementById('nlpInput');
  const nlpNormalized = document.getElementById('nlpNormalized');
  const nlpTokens = document.getElementById('nlpTokens');

  function titleCaseTr(str) {
    return str
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w.charAt(0).toLocaleUpperCase('tr-TR') + w.slice(1).toLocaleLowerCase('tr-TR'))
      .join(' ');
  }

  function updateNlpDemo() {
    if (!nlpInput || !nlpNormalized || !nlpTokens) return;
    const raw = (nlpInput.value || '').trim();
    if (!raw) {
      nlpNormalized.textContent = '—';
      nlpTokens.innerHTML = '';
      return;
    }

    const districtMap = {
      kadikoy: 'Kadıköy',
      sisli: 'Şişli',
      besiktas: 'Beşiktaş',
      uskudar: 'Üsküdar',
      caferaga: 'Caferağa',
      buyukdere: 'Büyükdere',
      'abide-i': 'Abide-i',
      hurriyet: 'Hürriyet',
      ist: 'İstanbul',
      istanbul: 'İstanbul',
      merkez: 'Merkez',
      levent: 'Levent',
      moda: 'Moda'
    };

    let clean = raw
      .replace(/[.,;/]+/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/\b(mh|mah)\b/gi, 'Mahallesi')
      .replace(/\b(cd|cad)\b/gi, 'Caddesi')
      .replace(/\b(sk|sok)\b/gi, 'Sokak')
      .replace(/\bapt\s*[:.]?\s*/gi, 'Apartmanı ')
      .replace(/\bno\s*[:.]?\s*(\d+[a-z]?)/gi, 'No:$1')
      .replace(/\b(d|daire)\s*[:.]?\s*(\d+)/gi, 'Daire:$2')
      .replace(/\b(k|kat)\s*[:.]?\s*(\d+)/gi, 'Kat:$2');

    const words = clean.split(' ').map((w) => {
      if (/^(No:|Daire:|Kat:|Mahallesi|Caddesi|Sokak|Apartmanı)/i.test(w)) return w;
      const key = w.toLocaleLowerCase('tr-TR');
      return districtMap[key] || titleCaseTr(w);
    });

    const normalized = words.join(' ');
    nlpNormalized.textContent = normalized;

    const tags = [];
    const city = normalized.match(/(?:^|\s)(İstanbul)(?=\s|$)/i);
    const dist = normalized.match(/(?:^|\s)(Kadıköy|Şişli|Beşiktaş|Üsküdar)(?=\s|$)/i);
    const mah = normalized.match(/([A-ZÇĞİÖŞÜ][a-zçğıöşü]+)\s+Mahallesi/);
    const cad = normalized.match(/((?:[A-ZÇĞİÖŞÜ][a-zçğıöşü-]+\s+){0,1}[A-ZÇĞİÖŞÜ][a-zçğıöşü-]+)\s+Caddesi/);
    const no = normalized.match(/No:\S+/);
    const kat = normalized.match(/Kat:\S+/);
    const daire = normalized.match(/Daire:\S+/);

    if (city) tags.push((currentLang === 'tr' ? 'İl: ' : 'City: ') + city[1]);
    if (dist) tags.push((currentLang === 'tr' ? 'İlçe: ' : 'District: ') + dist[1]);
    if (mah) tags.push((currentLang === 'tr' ? 'Mahalle: ' : 'Neighborhood: ') + mah[1]);
    if (cad) tags.push((currentLang === 'tr' ? 'Cadde: ' : 'Street: ') + cad[1].trim());
    if (no) tags.push(no[0]);
    if (kat) tags.push(kat[0]);
    if (daire) tags.push(daire[0]);

    nlpTokens.innerHTML = tags.map((t) => `<span class="demo-tag">${t}</span>`).join('');
  }

  if (nlpInput) {
    nlpInput.addEventListener('input', updateNlpDemo);
  }
  document.querySelectorAll('[data-addr-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!nlpInput) return;
      nlpInput.value = btn.getAttribute('data-addr-preset') || '';
      updateNlpDemo();
    });
  });

  // Mini Demo 2: Fraud Threshold Tradeoff (DAC'24 Yapı Kredi)
  const fraudSlider = document.getElementById('fraudSlider');
  const fraudTauVal = document.getElementById('fraudTauVal');
  const fraudPrecision = document.getElementById('fraudPrecision');
  const fraudRecall = document.getElementById('fraudRecall');
  const fraudFpr = document.getElementById('fraudFpr');
  const fraudNote = document.getElementById('fraudNote');

  function updateFraudDemo() {
    if (!fraudSlider) return;
    const tau = Number(fraudSlider.value) / 100;
    const prec = Math.min(98, Math.max(42, Math.round(35 + tau * 78)));
    const rec = Math.min(97, Math.max(36, Math.round(108 - tau * 62)));
    const fpr = Math.max(0.2, (5.2 - tau * 5.4)).toFixed(1);

    if (fraudTauVal) fraudTauVal.textContent = tau.toFixed(2);
    if (fraudPrecision) fraudPrecision.textContent = `${prec}%`;
    if (fraudRecall) fraudRecall.textContent = `${rec}%`;
    if (fraudFpr) fraudFpr.textContent = `${fpr}%`;

    if (fraudNote) {
      if (tau < 0.4) {
        fraudNote.textContent = currentLang === 'tr'
          ? 'Düşük eşik: daha fazla dolandırıcılık yakalanır ama meşru müşteri sepetlerinde yanlış alarm artar.'
          : 'Low threshold: catches more fraud cases, but increases false alarms on legitimate checkouts.';
      } else if (tau > 0.7) {
        fraudNote.textContent = currentLang === 'tr'
          ? 'Yüksek eşik: neredeyse sıfır yanlış alarm, ancak sinsi anomali vakalarının bir kısmı kaçabilir.'
          : 'High threshold: minimal friction for real shoppers, but subtler fraud anomalies can slip through.';
      } else {
        fraudNote.textContent = currentLang === 'tr'
          ? 'Dengeli bölge: perakende sepet akışını kesmeden precision ve recall arasında optimum denge.'
          : 'Balanced operating zone: strong fraud capture while keeping false alarms low on retail baskets.';
      }
    }
  }

  if (fraudSlider) {
    fraudSlider.addEventListener('input', updateFraudDemo);
  }

  // Lightbox for real travel/field/summit photos
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let galleryCards = [];
  let idx = 0;

  function renderLightbox(i) {
    if (!galleryCards.length || !lightbox) return;
    idx = (i + galleryCards.length) % galleryCards.length;
    const card = galleryCards[idx];
    const img = card.querySelector('img');
    const cap = card.querySelector('figcaption');
    if (!img) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || '';
    lightboxCaption.textContent = cap ? cap.textContent : '';
    const multi = galleryCards.length > 1;
    if (lightboxPrev) lightboxPrev.style.display = multi ? 'flex' : 'none';
    if (lightboxNext) lightboxNext.style.display = multi ? 'flex' : 'none';
  }

  document.querySelectorAll('.photo-card').forEach((card) => {
    card.addEventListener('click', () => {
      if (!card.classList.contains('has-photo')) return;
      const group = card.getAttribute('data-group');
      const selector = group
        ? `.photo-card.has-photo[data-group="${group}"]`
        : '.photo-card.has-photo';
      galleryCards = Array.from(document.querySelectorAll(selector));
      renderLightbox(Math.max(0, galleryCards.indexOf(card)));
      if (lightbox) lightbox.hidden = false;
    });
  });

  function closeLightbox() { if (lightbox) lightbox.hidden = true; }
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => renderLightbox(idx - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => renderLightbox(idx + 1));
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightbox(idx - 1);
    if (e.key === 'ArrowRight') renderLightbox(idx + 1);
  });

  setLang(currentLang);
})();
