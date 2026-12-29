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

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && !toggle.contains(e.target)) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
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

    const validateEnquiry = () => {
      if (typeof enqForm.reportValidity === 'function' && !enqForm.reportValidity()) return false;
      return true;
    };

    const waBtn = document.getElementById('btn-send-whatsapp');
    const mailBtn = document.getElementById('btn-send-email');
    if (waBtn) {
      waBtn.addEventListener('click', () => {
        if (!validateEnquiry()) return;
        sendLeadAlert({
          source: 'contact-whatsapp',
          label: 'Contact form WhatsApp',
          name: document.getElementById('enq-name')?.value || '',
          phone: document.getElementById('enq-phone')?.value || '',
          business: document.getElementById('enq-business')?.value || '',
          role: document.getElementById('enq-role')?.value || '',
          topic: document.getElementById('enq-topic')?.value || '',
          notes: document.getElementById('enq-notes')?.value || '',
        });
        window.open(`https://wa.me/918727074564?text=${buildText()}`, '_blank', 'noopener,noreferrer');
      });
    }
    if (mailBtn) {
      mailBtn.addEventListener('click', () => {
        if (!validateEnquiry()) return;
        sendLeadAlert({
          source: 'contact-email',
          label: 'Contact form Email',
          name: document.getElementById('enq-name')?.value || '',
          phone: document.getElementById('enq-phone')?.value || '',
          business: document.getElementById('enq-business')?.value || '',
          role: document.getElementById('enq-role')?.value || '',
          topic: document.getElementById('enq-topic')?.value || '',
          notes: document.getElementById('enq-notes')?.value || '',
        });
        const topic = encodeURIComponent(document.getElementById('enq-topic')?.value || 'UBS Enquiry');
        window.location.href = `mailto:support@kdfincorp.in?subject=${topic}&body=${buildText()}`;
      });
    }
  }

  function sendLeadAlert(payload) {
    try {
      const data = JSON.stringify({ page: window.location.pathname || '/', ...payload });
      fetch('https://kd-server-728cca73.kdsoftwares-728cca73.workers.dev/_kd/public/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: data,
        keepalive: true,
        mode: 'cors',
      }).catch(() => {});
    } catch (_) {}
  }

  document.querySelectorAll('a[href*="wa.me/918727074564"]').forEach((link) => {
    link.addEventListener('click', () => {
      const section = link.closest('section[id]')?.id || '';
      const label = (link.getAttribute('data-ui-action') || link.getAttribute('aria-label') || link.textContent || 'WhatsApp link').replace(/\s+/g, ' ').trim();
      sendLeadAlert({
        source: 'whatsapp-link',
        label: section ? `${label} (#${section})` : label,
      });
    });
  });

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

  // 6. Sticky Header Scroll Elevation & Back-to-Top Floating Pill
  const siteHeader = document.querySelector('.site-header');
  const backTopBtn = document.createElement('button');
  backTopBtn.type = 'button';
  backTopBtn.className = 'ubs-back-top';
  backTopBtn.setAttribute('aria-label', 'Back to top');
  backTopBtn.innerHTML = '<span aria-hidden="true">&#8593;</span><span>Top</span>';
  document.body.appendChild(backTopBtn);
  backTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset || 0;
    if (siteHeader) siteHeader.classList.toggle('is-scrolled', y > 24);
    backTopBtn.classList.toggle('is-shown', y > 450);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 7. In-page Screenshot Lightbox Modal
  const shotTriggers = document.querySelectorAll('#ubs-preview-link, .screen-thumb');
  if (shotTriggers.length) {
    const box = document.createElement('div');
    box.className = 'ubs-lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Screenshot preview');
    box.innerHTML =
      '<div class="ubs-lightbox-dialog">' +
      '<img src="" alt="" />' +
      '<div class="ubs-lightbox-bar"><span class="ubs-lightbox-title"></span>' +
      '<button type="button" class="ubs-lightbox-close">Close</button></div></div>';
    document.body.appendChild(box);
    const boxImg = box.querySelector('img');
    const boxTitle = box.querySelector('.ubs-lightbox-title');
    const boxClose = box.querySelector('.ubs-lightbox-close');
    const closeBox = () => {
      box.classList.remove('is-open');
      boxImg.removeAttribute('src');
    };
    boxClose.addEventListener('click', closeBox);
    box.addEventListener('click', (e) => {
      if (e.target === box) closeBox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && box.classList.contains('is-open')) closeBox();
    });
    shotTriggers.forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        const href = trigger.getAttribute('href');
        if (!href) return;
        e.preventDefault();
        const img = trigger.querySelector('img') || document.getElementById('ubs-preview-img');
        boxImg.src = href;
        boxImg.alt = img?.getAttribute('alt') || 'UBS screenshot';
        boxTitle.textContent = trigger.getAttribute('aria-label') || boxImg.alt;
        box.classList.add('is-open');
        boxClose.focus();
      });
    });
  }

  // 7. Smooth Scroll-Reveal for Cards & Spotlights
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = document.querySelectorAll(
    '.feature-card, .price-card, .trust-card, .screen-card, .audience-card, .payroll-spotlight'
  );
  if (!reducedMotion && 'IntersectionObserver' in window && revealTargets.length) {
    revealTargets.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.96) {
        el.classList.add('ubs-reveal');
        el.style.setProperty('--reveal-delay', `${(idx % 6) * 45}ms`);
      }
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    document.querySelectorAll('.ubs-reveal').forEach((el) => observer.observe(el));
  }
})();
