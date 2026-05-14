
(function initStickyBar() {
  const bar    = document.getElementById('sticky-bar');
  const hero   = document.getElementById('hero');
  if (!bar || !hero) return;

  bar.classList.remove('hidden');

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        bar.style.transform = 'translateY(-100%)';
        bar.setAttribute('aria-hidden', 'true');
      } else {
        bar.style.transform = 'translateY(0)';
        bar.setAttribute('aria-hidden', 'false');
      }
    },
    { threshold: 0 }
  );
  observer.observe(hero);
  bar.style.transition = 'transform 0.4s cubic-bezier(.4,0,.2,1)';
  bar.style.transform  = 'translateY(-100%)';
})();


(function initNav() {
  const btn   = document.getElementById('hamburger');
  const links = document.getElementById('nav-links');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });

  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !links.contains(e.target)) {
      links.classList.remove('open');
    }
  });
})();


(function initCarousel() {
  const carousel   = document.getElementById('carousel');
  const track      = document.getElementById('carousel-track');
  const prevBtn    = document.getElementById('carousel-prev');
  const nextBtn    = document.getElementById('carousel-next');
  const thumbsEl   = document.getElementById('carousel-thumbs');
  const zoomBox    = document.getElementById('zoom-preview');
  const zoomImg    = document.getElementById('zoom-img');
  if (!track) return;

  const slides  = track.querySelectorAll('.carousel__slide');
  const thumbs  = thumbsEl ? thumbsEl.querySelectorAll('.thumb') : [];
  let   current = 0;
  let   autoPlay;

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;

    thumbs.forEach((t, i) => t.classList.toggle('active', i === current));

    const activeImg = slides[current] && slides[current].querySelector('img');
    if (zoomImg && activeImg) {
      zoomImg.src = activeImg.src;
    }
  }

  prevBtn && prevBtn.addEventListener('click', () => { goTo(current - 1); resetAutoPlay(); });
  nextBtn && nextBtn.addEventListener('click', () => { goTo(current + 1); resetAutoPlay(); });

  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      goTo(parseInt(thumb.dataset.index, 10));
      resetAutoPlay();
    });
  });


  const inner = carousel && carousel.querySelector('.carousel__inner');
  if (inner && zoomBox && zoomImg) {
    inner.addEventListener('mousemove', (e) => {
      const rect = inner.getBoundingClientRect();
      const x    = e.clientX - rect.left;
      const y    = e.clientY - rect.top;

      
      const spaceRight = window.innerWidth - rect.right;
      if (spaceRight > 240) {
        zoomBox.style.left  = '';
        zoomBox.style.right = '-235px';
      } else {
        zoomBox.style.right = '';
        zoomBox.style.left  = '-235px';
      }
   
      const topPos = Math.max(0, Math.min(y - 110, rect.height - 220));
      zoomBox.style.top = `${topPos}px`;

    
      const pctX = Math.max(0, Math.min((x / rect.width)  * 100, 100));
      const pctY = Math.max(0, Math.min((y / rect.height) * 100, 100));
      zoomImg.style.objectPosition = `${pctX}% ${pctY}%`;
      zoomImg.style.transform      = 'scale(1.6)';
      zoomImg.style.transformOrigin= `${pctX}% ${pctY}%`;
    });

    inner.addEventListener('mouseleave', () => {
      zoomImg.style.transform = 'scale(1)';
    });

   
    const firstImg = slides[0] && slides[0].querySelector('img');
    if (firstImg) zoomImg.src = firstImg.src;
  }

  function startAutoPlay() {
    autoPlay = setInterval(() => goTo(current + 1), 4500);
  }
  function resetAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
  }

  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) { dx < 0 ? goTo(current + 1) : goTo(current - 1); resetAutoPlay(); }
  });

  goTo(0);
  startAutoPlay();
})();


(function initIndustriesCarousel() {
  const track  = document.getElementById('ind-carousel');
  const prev   = document.getElementById('ind-prev');
  const next   = document.getElementById('ind-next');
  if (!track) return;

  const cards      = track.querySelectorAll('.industry-card');
  const total      = cards.length;
  let   currentIdx = 0;

  function getVisibleCount() {
    const w = window.innerWidth;
    if (w <= 640)  return 1;
    if (w <= 1080) return 2;
    return 4;
  }

  function scrollTo(idx) {
    const visible = getVisibleCount();
    const maxIdx  = Math.max(0, total - visible);
    currentIdx    = Math.max(0, Math.min(idx, maxIdx));
    const cardW   = cards[0].offsetWidth + 20; // gap: 1.25rem ≈ 20px
    track.style.transform = `translateX(-${currentIdx * cardW}px)`;
    track.style.transition = 'transform .45s cubic-bezier(.4,0,.2,1)';
  }

  prev && prev.addEventListener('click', () => scrollTo(currentIdx - 1));
  next && next.addEventListener('click', () => scrollTo(currentIdx + 1));


  let tx = 0;
  track.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   (e) => {
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 40) { dx < 0 ? scrollTo(currentIdx + 1) : scrollTo(currentIdx - 1); }
  });

  window.addEventListener('resize', () => scrollTo(currentIdx));
})();


(function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const btn = item.querySelector('.faq-q');
    const ans = item.querySelector('.faq-a');
    if (!btn || !ans) return;

    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';

      items.forEach((other) => {
        other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        other.querySelector('.faq-a').classList.remove('open');
      });

    
      if (!expanded) {
        btn.setAttribute('aria-expanded', 'true');
        ans.classList.add('open');
      }
    });
  });
})();


(function initTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
})();


function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('open');
  document.body.style.overflow = 'hidden';

  el.addEventListener('click', function handler(e) {
    if (e.target === el) {
      closeModal(id);
      el.removeEventListener('click', handler);
    }
  });


  function escHandler(e) {
    if (e.key === 'Escape') { closeModal(id); document.removeEventListener('keydown', escHandler); }
  }
  document.addEventListener('keydown', escHandler);
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('open');
  document.body.style.overflow = '';
}

window.openModal  = openModal;
window.closeModal = closeModal;


document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.getElementById('nav-links')?.classList.remove('open');
    }
  });
});