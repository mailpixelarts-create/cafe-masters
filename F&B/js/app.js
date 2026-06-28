/* ==========================================================
   APP.JS — Master Init
   ========================================================== */
document.addEventListener('DOMContentLoaded', function() {

  gsap.registerPlugin(ScrollTrigger);

  /* ====================================
     HEADER — VISIBLE IMMEDIATELY
     ==================================== */
  document.getElementById('header').style.opacity = '1';

  /* ====================================
     LENIS
     ==================================== */
  window.lenis = null;
  var isMobile = window.innerWidth <= 1000;

  if (!isMobile && typeof Lenis !== 'undefined') {
    window.lenis = new Lenis({ lerp: 0.06, smoothWheel: true });
    window.lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function(time) { window.lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  /* ====================================
     MODULES
     ==================================== */
  initCursor();
  initSnapScroll();
  initColorShift();
  initHeroAnimation();

  /* ====================================
     HERO ANIMATION
     ==================================== */
  function initHeroAnimation() {
    setTimeout(function() {
      var volume = document.querySelector('.hero-volume');
      if (volume) volume.classList.add('breathe');
    }, 1800);
  }

  /* ====================================
     MENU
     ==================================== */
  var menuOverlay = document.getElementById('menuOverlay');
  var menuTrigger = document.getElementById('menuTrigger');
  var menuClose = document.getElementById('menuClose');

  if (menuTrigger) {
    var menuTl = null;

    menuTrigger.addEventListener('click', function() {
      if (menuTl) menuTl.kill();

      menuOverlay.classList.add('open');
      menuTl = gsap.timeline();
      menuTl.to(menuOverlay, { opacity: 1, y: 0, duration: 0.7, ease: 'power4.out' })
        .from('.menu-item', { y: 50, opacity: 0, stagger: 0.05, duration: 0.4, ease: 'power3.out' }, '-=0.5')
        .to(menuClose, { opacity: 1, duration: 0.5 }, '-=0.2');

      if (window.lenis) window.lenis.stop();
    });
  }

  if (menuClose) {
    menuClose.addEventListener('click', closeMenu);
  }

  function closeMenu() {
    gsap.to(menuOverlay, {
      opacity: 0, y: '-100%', duration: 0.5, ease: 'power4.in',
      onComplete: function() { menuOverlay.classList.remove('open'); }
    });
    if (window.lenis) window.lenis.start();
  }

  // Menu item click → scroll to panel
  document.querySelectorAll('.menu-item').forEach(function(item) {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      var panelIndex = parseInt(item.getAttribute('data-panel'));
      closeMenu();
      setTimeout(function() {
        scrollToPanel(panelIndex);
      }, 600);
    });
  });

  /* ====================================
     BRAND LOGO → SCROLL TO TOP
     ==================================== */
  var brandLogo = document.getElementById('brandLogo');
  if (brandLogo) {
    brandLogo.addEventListener('click', function(e) {
      e.preventDefault();
      if (menuOverlay && menuOverlay.classList.contains('open')) {
        closeMenu();
        setTimeout(scrollToTop, 600);
      } else {
        scrollToTop();
      }
    });
  }

  function scrollToTop() {
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 2, easing: function(t) {
        return t < 0.5
          ? 4 * t * t * t
          : 1 - Math.pow(-2 * t + 2, 3) / 2;
      }});
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

});
