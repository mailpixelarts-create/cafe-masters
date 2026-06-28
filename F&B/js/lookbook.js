/* ==========================================================
   --F&B LOOKBOOK — Wide Frame Interactions
   ========================================================== */

document.addEventListener('DOMContentLoaded', function() {

  /* ====================================
     SMOOTH SCROLL FOR ANCHOR LINKS
     ==================================== */
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ====================================
     HEADER SCROLL EFFECT
     ==================================== */
  var header = document.querySelector('.header');

  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 100) {
      header.style.background = 'rgba(245, 243, 238, 0.95)';
      header.style.backdropFilter = 'blur(10px)';
      header.style.webkitBackdropFilter = 'blur(10px)';
    } else {
      header.style.background = 'var(--bg)';
      header.style.backdropFilter = 'none';
      header.style.webkitBackdropFilter = 'none';
    }
  }, { passive: true });

  /* ====================================
     FRAME REVEAL ON SCROLL
     ==================================== */
  var frames = document.querySelectorAll('.frame');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('frame--visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.2,
      rootMargin: '0px 0px -80px 0px'
    });

    frames.forEach(function(frame) {
      frame.style.opacity = '0';
      frame.style.transform = 'translateY(30px)';
      frame.style.transition = 'opacity 0.8s var(--ease), transform 0.8s var(--ease)';
      observer.observe(frame);
    });
  }

  /* Add visible class styles */
  var style = document.createElement('style');
  style.textContent = '.frame--visible { opacity: 1 !important; transform: translateY(0) !important; }';
  document.head.appendChild(style);

  /* ====================================
     PARALLAX EFFECT ON IMAGES
     ==================================== */
  window.addEventListener('scroll', function() {
    frames.forEach(function(frame) {
      var rect = frame.getBoundingClientRect();
      var scrollPercent = rect.top / window.innerHeight;
      var img = frame.querySelector('.frame-image img');
      if (img && rect.top < window.innerHeight && rect.bottom > 0) {
        var offset = scrollPercent * 30;
        img.style.transform = 'translateY(' + offset + 'px) scale(1.05)';
      }
    });
  }, { passive: true });

});
