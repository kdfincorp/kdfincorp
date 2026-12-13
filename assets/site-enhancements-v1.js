(() => {
  'use strict';

  // Product demo video switcher on homepage / features
  const video = document.getElementById('ubs-demo-video');
  const caption = document.getElementById('ubs-demo-caption');
  const tabs = document.querySelectorAll('.demo-tab[data-video]');
  if (video && tabs.length) {
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const src = tab.getAttribute('data-video');
        const poster = tab.getAttribute('data-poster');
        const text = tab.getAttribute('data-caption') || '';
        tabs.forEach((t) => t.setAttribute('aria-selected', 'false'));
        tab.setAttribute('aria-selected', 'true');
        if (poster) video.setAttribute('poster', poster);
        if (src) {
          video.pause();
          video.setAttribute('src', src);
          video.load();
          video.play().catch(() => {});
        }
        if (caption) caption.textContent = text;
      });
    });
  }

  // Contact / Demo enquiry helper -> pre-fills WhatsApp or Email cleanly
  const enquiryForm = document.getElementById('ubs-enquiry-form');
  if (enquiryForm) {
    const buildText = () => {
      const name = (document.getElementById('enq-name')?.value || '').trim();
      const biz = (document.getElementById('enq-business')?.value || '').trim();
      const phone = (document.getElementById('enq-phone')?.value || '').trim();
      const role = document.getElementById('enq-role')?.value || 'Business Owner';
      const topic = document.getElementById('enq-topic')?.value || 'UBS Single PC';
      const notes = (document.getElementById('enq-notes')?.value || '').trim();
      return [
        'Hello KD FINCORP,',
        `Name: ${name || '-'}`,
        `Role: ${role}`,
        `Business / Firm: ${biz || '-'}`,
        `Phone: ${phone || '-'}`,
        `Enquiry: ${topic}`,
        notes ? `Details: ${notes}` : ''
      ].filter(Boolean).join('\n');
    };

    document.getElementById('btn-send-whatsapp')?.addEventListener('click', () => {
      const msg = encodeURIComponent(buildText());
      window.open(`https://wa.me/918727074564?text=${msg}`, '_blank', 'noopener,noreferrer');
    });

    document.getElementById('btn-send-email')?.addEventListener('click', () => {
      const topic = document.getElementById('enq-topic')?.value || 'UBS Enquiry';
      const msg = encodeURIComponent(buildText());
      window.location.href = `mailto:kdfincorpindia@gmail.com?subject=${encodeURIComponent('KD FINCORP - ' + topic)}&body=${msg}`;
    });
  }

  // Optional analytics event hooks (configure window.UBS_GA_ID when GA4 property is ready)
  document.addEventListener('click', (event) => {
    const target = event.target.closest('a, button');
    if (!target) return;
    const action = target.getAttribute('data-ui-action') || target.getAttribute('data-download');
    if (action && typeof window.gtag === 'function') {
      window.gtag('event', 'ubs_cta_click', { event_category: 'engagement', event_label: action });
    }
  });
})();
