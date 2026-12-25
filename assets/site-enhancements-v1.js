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

  // 2. Interactive Screenshot Workflow Switcher (replaces video showcase)
  const previewImg = document.getElementById('ubs-preview-img');
  const previewLink = document.getElementById('ubs-preview-link');
  const captionEl = document.getElementById('ubs-preview-caption');
  const tabs = document.querySelectorAll('.demo-tab[data-image]');
  if (previewImg && tabs.length) {
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((item) => item.setAttribute('aria-selected', 'false'));
        tab.setAttribute('aria-selected', 'true');
        const nextSrc = tab.getAttribute('data-image');
        const nextAlt = tab.getAttribute('data-alt');
        const nextCaption = tab.getAttribute('data-caption');
        if (nextSrc) {
          previewImg.setAttribute('src', nextSrc);
          if (previewLink) previewLink.setAttribute('href', nextSrc);
        }
        if (nextAlt) previewImg.setAttribute('alt', nextAlt);
        if (captionEl && nextCaption) captionEl.textContent = nextCaption;
      });
    });
  }

  // 3. Interactive Contact / Enquiry Builder (WhatsApp + Email)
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
        window.open(`https://wa.me/918727074564?text=${buildText()}`, '_blank', 'noopener,noreferrer');
      });
    }
    if (mailBtn) {
      mailBtn.addEventListener('click', () => {
        const topic = encodeURIComponent(document.getElementById('enq-topic')?.value || 'UBS Enquiry');
        window.location.href = `mailto:kdfincorpindia@gmail.com?subject=${topic}&body=${buildText()}`;
      });
    }
  }

  // 3b. CSP-safe print button on User Manual
  document.getElementById('print-manual-btn')?.addEventListener('click', () => {
    window.print();
  });

  // 4. Analytics hook (fires when gtag is present)
  document.querySelectorAll('[data-ui-action], [data-download]').forEach((el) => {
    el.addEventListener('click', () => {
      if (typeof window.gtag === 'function') {
        const label = el.getAttribute('data-download') || el.getAttribute('data-ui-action') || el.textContent.trim();
        window.gtag('event', 'ubs_cta_click', { event_category: 'engagement', event_label: label });
      }
    });
  });

  // 5. Touch-friendly toggle for feature-card hover details
  const featureCards = document.querySelectorAll('.feature-card');
  if (featureCards.length) {
    featureCards.forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;
        if (window.matchMedia('(hover: none)').matches) {
          const wasOpen = card.classList.contains('is-open');
          featureCards.forEach((c) => c.classList.remove('is-open'));
          if (!wasOpen) card.classList.add('is-open');
        }
      });
    });
  }
})();
