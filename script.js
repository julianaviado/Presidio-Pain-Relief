/* =========================================================================
   Presidio Pain Relief — script.js
   Progressive enhancement only: the page is fully usable without JS.
   1. Mobile navigation
   2. Sticky header state
   3. Current-section highlighting
   4. Reviews scroller controls
   5. Footer year
   ========================================================================= */

(function () {
  'use strict';

  var mql = window.matchMedia('(max-width: 68.75rem)');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* -----------------------------------------------------------------------
     1. Mobile navigation
     ----------------------------------------------------------------------- */
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('primary-nav');

  function openNav() {
    nav.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
  }

  function closeNav(returnFocus) {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) toggle.focus();
  }

  // Above the breakpoint the nav is always laid out, so the toggle reports
  // collapsed state only while it is actually in charge of visibility.
  function syncNav() {
    if (!mql.matches) closeNav(false);
  }

  if (toggle && nav) {
    mql.addEventListener('change', syncNav);

    toggle.addEventListener('click', function () {
      if (toggle.getAttribute('aria-expanded') === 'true') closeNav(false);
      else openNav();
    });

    // Close after choosing a destination, and on Escape.
    nav.addEventListener('click', function (event) {
      if (mql.matches && event.target.closest('a')) closeNav(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeNav(true);
      }
    });

    document.addEventListener('click', function (event) {
      if (!mql.matches) return;
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (event.target.closest('#primary-nav, #nav-toggle')) return;
      closeNav(false);
    });
  }

  /* -----------------------------------------------------------------------
     2. Sticky header state
     ----------------------------------------------------------------------- */
  var header = document.getElementById('site-header');

  if (header) {
    var setStuck = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    setStuck();
    window.addEventListener('scroll', setStuck, { passive: true });
  }

  /* -----------------------------------------------------------------------
     3. Current-section highlighting
     ----------------------------------------------------------------------- */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.primary-nav__list a[href^="#"]')
  );

  if (navLinks.length && 'IntersectionObserver' in window) {
    var sections = navLinks
      .map(function (link) { return document.querySelector(link.getAttribute('href')); })
      .filter(Boolean);

    var markCurrent = function (id) {
      navLinks.forEach(function (link) {
        if (link.getAttribute('href') === '#' + id) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    };

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) markCurrent(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* -----------------------------------------------------------------------
     4. Reviews scroller controls
     ----------------------------------------------------------------------- */
  document.querySelectorAll('[data-scroller]').forEach(function (scroller) {
    var track = scroller.querySelector('[data-scroller-track]');
    var controls = scroller.querySelector('[data-scroller-controls]');
    if (!track || !controls) return;

    var prev = controls.querySelector('[data-scroller-prev]');
    var next = controls.querySelector('[data-scroller-next]');

    function step() {
      var card = track.querySelector('.scroller__list > *');
      return card ? card.getBoundingClientRect().width + 24 : track.clientWidth * 0.8;
    }

    function scrollBy(direction) {
      track.scrollBy({
        left: direction * step(),
        behavior: reduceMotion.matches ? 'auto' : 'smooth'
      });
    }

    function update() {
      var overflows = track.scrollWidth - track.clientWidth > 2;
      controls.hidden = !overflows;
      if (!overflows) return;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    }

    prev.addEventListener('click', function () { scrollBy(-1); });
    next.addEventListener('click', function () { scrollBy(1); });
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  /* -----------------------------------------------------------------------
     5. Footer year
     ----------------------------------------------------------------------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
