(() => {
  'use strict';

  // 1. Accessible Mobile Navigation Drawer Toggle
  document.querySelectorAll('.nav-toggle').forEach((toggle) => {
    const navId = toggle.getAttribute('aria-controls');
    const nav = navId ? document.getElementById(navId) : toggle.nextElementSibling;
    if (!nav) return;

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  });

  // 2. Microsoft Store pill link enhancement for Windows Download button
  const windowsBtn = document.querySelector('[data-download="windows"]');
  if (windowsBtn && !document.querySelector('[data-download="microsoft-store"]')) {
    const ctaRow = windowsBtn.closest('.download-cta-row');
    if (ctaRow) {
      const storeAnchor = document.createElement('a');
      storeAnchor.className = 'store-pill-link';
      storeAnchor.setAttribute('data-download', 'microsoft-store');
      storeAnchor.href = 'https://apps.microsoft.com/detail/9MV3JXTLXRK5';
      storeAnchor.target = '_blank';
      storeAnchor.rel = 'noopener noreferrer';
      storeAnchor.textContent = 'Get on Microsoft Store ↗';
      ctaRow.appendChild(storeAnchor);
    }
  }

  // 3. Demo Video Tab Switcher (loads clip cleanly when selected to avoid background net::ERR_ABORTED)
  const videoEl = document.getElementById('ubs-demo-video');
  const captionEl = document.getElementById('ubs-demo-caption');
  const tabs = document.querySelectorAll('.demo-tab[data-video]');
  if (videoEl && tabs.length) {
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((item) => item.setAttribute('aria-selected', 'false'));
        tab.setAttribute('aria-selected', 'true');
        const nextSrc = tab.getAttribute('data-video');
        const nextPoster = tab.getAttribute('data-poster');
        const nextCaption = tab.getAttribute('data-caption');
        if (nextPoster) videoEl.setAttribute('poster', nextPoster);
        if (nextSrc && videoEl.getAttribute('src') !== nextSrc) {
          videoEl.pause();
          videoEl.setAttribute('src', nextSrc);
          videoEl.load();
          videoEl.play().catch(() => {});
        }
        if (captionEl && nextCaption) captionEl.textContent = nextCaption;
      });
    });
  }

  // 4. Interactive Contact / Enquiry Builder (WhatsApp + Email)
  const enqForm = document.getElementById('ubs-enquiry-form');
  if (enqForm) {
    const buildText = () => {
      const name = (document.getElementById('enq-name')?.value || '').trim() || 'Not specified';
      const phone = (document.getElementById('enq-phone')?.value || '').trim() || 'Not specified';
      const business = (document.getElementById('enq-business')?.value || '').trim() || 'Not specified';
      const role = document.getElementById('enq-role')?.value || 'Business Owner';
      const topic = document.getElementById('enq-topic')?.value || 'UBS Product Enquiry';
      const notes = (document.getElementById('enq-notes')?.value || '').trim();
      return (
        `Hello KD FINCORP,%0A` +
        `Name: ${encodeURIComponent(name)}%0A` +
        `Phone: ${encodeURIComponent(phone)}%0A` +
        `Business / Firm: ${encodeURIComponent(business)}%0A` +
        `Profile: ${encodeURIComponent(role)}%0A` +
        `Enquiry: ${encodeURIComponent(topic)}` +
        (notes ? `%0ANotes: ${encodeURIComponent(notes)}` : '')
      );
    };

    const waBtn = document.getElementById('btn-send-whatsapp');
    const mailBtn = document.getElementById('btn-send-email');
    if (waBtn) {
      waBtn.addEventListener('click', () => {
        window.open(`https://wa.me/918727074564?text=${buildText()}`, '_blank', 'noopener');
      });
    }
    if (mailBtn) {
      mailBtn.addEventListener('click', () => {
        const topic = encodeURIComponent(document.getElementById('enq-topic')?.value || 'UBS Enquiry');
        window.location.href = `mailto:kdfincorpindia@gmail.com?subject=${topic}&body=${buildText()}`;
      });
    }
  }

  // 5. Analytics hook (fires when gtag / analytics is added)
  document.querySelectorAll('[data-ui-action], [data-download]').forEach((el) => {
    el.addEventListener('click', () => {
      if (typeof window.gtag === 'function') {
        const label = el.getAttribute('data-download') || el.getAttribute('data-ui-action') || el.textContent.trim();
        window.gtag('event', 'ubs_cta_click', { event_category: 'engagement', event_label: label });
      }
    });
  });
})();
