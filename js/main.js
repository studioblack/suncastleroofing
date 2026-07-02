(() => {
  'use strict';

  /* ---------------------------------------------------------------------
   * Services nav dropdown
   * ------------------------------------------------------------------- */
  const nav = document.getElementById('mainNav');
  const servicesItem = document.getElementById('servicesNavItem');
  if (nav && servicesItem) {
    servicesItem.addEventListener('mouseenter', () => servicesItem.classList.add('open'));
    nav.addEventListener('mouseleave', () => servicesItem.classList.remove('open'));
  }

  /* ---------------------------------------------------------------------
   * Mobile nav — hamburger toggle opens a slide-in panel with a scrim.
   * ------------------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navScrim = document.getElementById('navScrim');
  if (nav && navToggle && navScrim) {
    const closeNav = () => {
      nav.classList.remove('open');
      navScrim.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    };
    const openNav = () => {
      nav.classList.add('open');
      navScrim.classList.add('open');
      navToggle.setAttribute('aria-expanded', 'true');
    };
    navToggle.addEventListener('click', () => {
      if (nav.classList.contains('open')) closeNav();
      else openNav();
    });
    navScrim.addEventListener('click', closeNav);
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNav));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeNav();
    });
  }

  /* ---------------------------------------------------------------------
   * Background videos (hero + contact CTA) — force muted autoplay loop,
   * restart on 'ended' as a belt-and-suspenders fallback.
   * ------------------------------------------------------------------- */
  function setupVideo(v) {
    if (!v) return;
    v.muted = true;
    v.volume = 0;
    v.loop = true;
    v.addEventListener('ended', () => {
      v.currentTime = 0;
      v.play().catch(() => {});
    });
    const play = () => v.play().catch(() => {});
    if (v.readyState >= 2) play();
    else v.addEventListener('loadeddata', play, { once: true });
  }
  setupVideo(document.getElementById('heroVideo'));
  setupVideo(document.getElementById('ctaVideo'));

  /* ---------------------------------------------------------------------
   * Reviews carousel — 3 cards per view, looping via a doubled data set
   * so the arrows/dots always have a full window to slide into.
   * ------------------------------------------------------------------- */
  const reviews = [
    {
      quote: "My wife and I are extremely pleased with the results! There's a reason this company is rated 5 stars on every network. We highly recommend Suncastle Roofing!",
      avatar: 'img/review-eddie.png',
      name: 'Eddie Lobanovsky',
      location: 'North Port Resident'
    },
    {
      quote: "I'm so happy, my husband so happy. We couldn't have found a better company. Love the job!",
      avatar: 'img/review-sally.png',
      name: 'Sally Anderson',
      location: 'North Port Resident'
    },
    {
      quote: "If you need a roof, THIS IS THE COMPANY TO CALL!! From beginning to end, very professional, helpful, polite, hardworking... Can't say enough!",
      avatar: 'img/review-cari.webp',
      name: 'Cari Amato',
      location: 'Verified Google Review'
    }
  ];

  const track = document.getElementById('reviewsTrack');
  const dotsWrap = document.getElementById('reviewDots');
  const prevBtn = document.getElementById('reviewPrev');
  const nextBtn = document.getElementById('reviewNext');

  if (track && dotsWrap && prevBtn && nextBtn) {
    const loop = reviews.concat(reviews);
    let reviewIdx = 0;

    function escapeHtml(s) {
      const d = document.createElement('div');
      d.textContent = s;
      return d.innerHTML;
    }

    track.innerHTML = loop.map((r) => `
      <div class="review-slide">
        <div class="review-card">
          <figure class="testimonial">
            <div class="avatar"><img src="${r.avatar}" alt="${escapeHtml(r.name)}"></div>
            <blockquote>${escapeHtml(r.quote)}</blockquote>
            <figcaption>
              <div class="name">${escapeHtml(r.name)}</div>
              <div class="location">${escapeHtml(r.location)}</div>
            </figcaption>
          </figure>
        </div>
      </div>
    `).join('');

    dotsWrap.innerHTML = reviews.map((_, i) =>
      `<button aria-label="Go to review ${i + 1}" data-i="${i}"></button>`
    ).join('');
    const dots = Array.from(dotsWrap.querySelectorAll('button'));

    function render() {
      track.style.transform = `translateX(calc(${-reviewIdx} * ((100% - 48px) / 3 + 24px)))`;
      dots.forEach((d, i) => d.classList.toggle('active', i === reviewIdx));
    }

    function goTo(i) {
      const n = reviews.length;
      reviewIdx = ((i % n) + n) % n;
      render();
    }

    prevBtn.addEventListener('click', () => goTo(reviewIdx - 1));
    nextBtn.addEventListener('click', () => goTo(reviewIdx + 1));
    dots.forEach((d) => d.addEventListener('click', () => goTo(Number(d.dataset.i))));

    render();
  }

  /* ---------------------------------------------------------------------
   * FAQ accordion — one open at a time.
   * ------------------------------------------------------------------- */
  const faqList = document.getElementById('faqList');
  if (faqList) {
    const items = Array.from(faqList.querySelectorAll('.faq-item'));
    items.forEach((item) => {
      const btn = item.querySelector('.q');
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        items.forEach((i) => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    });
  }
})();
