/* ============================================================
   DBI — Design Build Inc.
   Vanilla JS — no frameworks, no build step.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Preloader ---------- */
  var preloader = document.getElementById('preloader');
  window.addEventListener('load', function () {
    setTimeout(function () {
      if (preloader) preloader.classList.add('is-hidden');
    }, 250);
  });
  // Fallback in case 'load' is slow / images are hotlinked and delayed
  setTimeout(function () {
    if (preloader) preloader.classList.add('is-hidden');
  }, 2200);

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header scroll state ---------- */
  var header = document.getElementById('siteHeader');
  var stickyCta = document.getElementById('stickyCta');
  var lastScrollCheck = false;

  function onScroll() {
    var scrolled = window.scrollY > 40;
    if (scrolled !== lastScrollCheck) {
      header && header.classList.toggle('is-scrolled', scrolled);
      lastScrollCheck = scrolled;
    }
    if (stickyCta) {
      stickyCta.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.6);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var menuToggle = document.getElementById('menuToggle');
  var mobileMenu = document.getElementById('mobileMenu');

  function closeMenu() {
    mobileMenu.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  }
  function openMenu() {
    mobileMenu.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
    document.body.style.overflow = 'hidden';
  }
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      var isOpen = mobileMenu.classList.contains('is-open');
      isOpen ? closeMenu() : openMenu();
    });
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------- Scroll reveal (Intersection Observer) ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Testimonial slider ---------- */
  var track = document.getElementById('testimonialTrack');
  if (track) {
    var cards = Array.prototype.slice.call(track.querySelectorAll('.testimonial-card'));
    var dots = Array.prototype.slice.call(document.querySelectorAll('#tDots .t-dot'));
    var prevBtn = document.getElementById('tPrev');
    var nextBtn = document.getElementById('tNext');
    var current = 0;
    var autoplayMs = 6000;
    var timer = null;

    function show(index) {
      current = (index + cards.length) % cards.length;
      cards.forEach(function (c, i) { c.classList.toggle('is-active', i === current); });
      dots.forEach(function (d, i) {
        d.classList.toggle('is-active', i === current);
        d.setAttribute('aria-selected', i === current ? 'true' : 'false');
      });
    }
    function next() { show(current + 1); }
    function prev() { show(current - 1); }
    function startAutoplay() {
      stopAutoplay();
      timer = setInterval(next, autoplayMs);
    }
    function stopAutoplay() { if (timer) clearInterval(timer); }

    nextBtn && nextBtn.addEventListener('click', function () { next(); startAutoplay(); });
    prevBtn && prevBtn.addEventListener('click', function () { prev(); startAutoplay(); });
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { show(i); startAutoplay(); });
    });
    track.addEventListener('mouseenter', stopAutoplay);
    track.addEventListener('mouseleave', startAutoplay);
    track.addEventListener('focusin', stopAutoplay);
    track.addEventListener('focusout', startAutoplay);

    show(0);
    startAutoplay();
  }

  /* ---------- Contact form (front-end only — no backend in this template) ---------- */
  var form = document.getElementById('contactForm');
  var formStatus = document.getElementById('formStatus');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        formStatus.textContent = 'Please complete all fields before submitting.';
        return;
      }
      var submitBtn = form.querySelector('.form-submit');
      submitBtn.setAttribute('disabled', 'true');
      formStatus.textContent = 'Sending…';

      // No backend is wired up in this static template.
      // Connect this form to an endpoint (e.g. your own API, Formspree, or Netlify Forms)
      // to receive submissions. See README.txt for guidance.
      setTimeout(function () {
        formStatus.textContent = 'Thank you — your message has been received. We will follow up within one business day.';
        form.reset();
        submitBtn.removeAttribute('disabled');
      }, 700);
    });
  }

  /* ---------- Smooth-scroll offset safety for older browsers ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = link.getAttribute('href');
      if (targetId.length > 1) {
        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          var headerOffset = 80;
          var top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      }
    });
  });

})();
