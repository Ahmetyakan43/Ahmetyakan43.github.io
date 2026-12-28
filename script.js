(function () {
  const html = document.documentElement;
  const langBtns = document.querySelectorAll('[data-lang-btn]');
  const heroCvLink = document.getElementById('heroCvLink');
  const footerCvLink = document.getElementById('footerCvLink');
  const copyBtns = document.querySelectorAll('.copy-btn');
  const toast = document.getElementById('toast');

  let currentLang = localStorage.getItem('afy_editorial_lang') || 'en';
  let toastTimer = null;

  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2000);
  }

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
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang-btn')));
  });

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

  // Lightbox for real travel/field photos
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
