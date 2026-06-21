import gsap from 'gsap';

export function initCursorAnimation(): void {
  const cursor = document.querySelector('.cursor');
  const cursorDot = document.querySelector('.cursor__dot');
  const cursorRing = document.querySelector('.cursor__ring');
  const cursorGlow = document.querySelector('.cursor__glow');
  const trailParticles = document.querySelectorAll('.cursor__trail-particle');

  if (!cursor || !cursorDot || !cursorRing || !cursorGlow) return;

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;
  let isHovering = false;
  let isClicking = false;

  // Track mouse position
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Instant dot follow
    gsap.set(cursorDot, { x: mouseX, y: mouseY });
    gsap.set(cursorGlow, { x: mouseX, y: mouseY });
  });

  // Ring follows with lag
  function animateRing() {
    const ringSpeed = 0.12;
    ringX += (mouseX - ringX) * ringSpeed;
    ringY += (mouseY - ringY) * ringSpeed;

    gsap.set(cursorRing, { x: ringX, y: ringY });

    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Trail particles — smoke effect
  trailParticles.forEach((particle, i) => {
    const speed = 0.08 - (i * 0.012);
    let px = mouseX;
    let py = mouseY;

    function animateTrail() {
      px += (mouseX - px) * speed;
      py += (mouseY - py) * speed;

      gsap.set(particle, {
        x: px,
        y: py,
        scale: 1 - (i * 0.15),
        opacity: isHovering ? 0.3 - (i * 0.05) : 0.15 - (i * 0.025),
      });

      requestAnimationFrame(animateTrail);
    }
    animateTrail();
  });

  // Interactive element detection
  function setupMagneticElements() {
    const magneticElements = document.querySelectorAll('a, button, .cursor-magnetic');
    const textElements = document.querySelectorAll('.hero__title, h1, h2, h3');

    magneticElements.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        isHovering = true;
        gsap.to(cursorRing, {
          scale: 2.2,
          borderColor: 'rgba(180, 138, 74, 0.6)',
          duration: 0.4,
          ease: 'power2.out',
        });
        gsap.to(cursorGlow, {
          scale: 1.8,
          opacity: 0.5,
          duration: 0.4,
        });
        gsap.to(cursorDot, {
          scale: 0.5,
          duration: 0.3,
        });
      });

      el.addEventListener('mouseleave', () => {
        isHovering = false;
        gsap.to(cursorRing, {
          scale: 1,
          borderColor: 'rgba(180, 138, 74, 0.3)',
          duration: 0.4,
          ease: 'power2.out',
        });
        gsap.to(cursorGlow, {
          scale: 1,
          opacity: 0.2,
          duration: 0.4,
        });
        gsap.to(cursorDot, {
          scale: 1,
          duration: 0.3,
        });
      });

      // Magnetic pull effect
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - centerX) * 0.15;
        const deltaY = (e.clientY - centerY) * 0.15;

        gsap.to(el, {
          x: deltaX,
          y: deltaY,
          duration: 0.4,
          ease: 'power2.out',
        });
      });

      el.addEventListener('mouseleave', () => {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1, 0.5)',
        });
      });
    });

    // Text elements — cursor shrinks to I-beam
    textElements.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        gsap.to(cursorRing, {
          scale: 0.5,
          borderColor: 'rgba(180, 138, 74, 0.4)',
          borderRadius: '2px',
          duration: 0.3,
        });
        gsap.to(cursorDot, {
          scale: 0.3,
          duration: 0.2,
        });
      });

      el.addEventListener('mouseleave', () => {
        gsap.to(cursorRing, {
          scale: 1,
          borderColor: 'rgba(180, 138, 74, 0.3)',
          borderRadius: '50%',
          duration: 0.3,
        });
        gsap.to(cursorDot, {
          scale: 1,
          duration: 0.2,
        });
      });
    });
  }

  // Click effects
  document.addEventListener('mousedown', () => {
    isClicking = true;
    gsap.to(cursorDot, { scale: 0.6, duration: 0.1 });
    gsap.to(cursorRing, { scale: 0.85, duration: 0.1 });

    // Ripple effect
    gsap.to(cursorGlow, {
      scale: 2.5,
      opacity: 0.6,
      duration: 0.3,
      ease: 'power2.out',
      onComplete: () => {
        gsap.to(cursorGlow, {
          scale: 1,
          opacity: 0.2,
          duration: 0.5,
          ease: 'power2.out',
        });
      },
    });
  });

  document.addEventListener('mouseup', () => {
    isClicking = false;
    gsap.to(cursorDot, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
    gsap.to(cursorRing, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
  });

  // Hide on touch devices
  const isTouchDevice = 'ontouchstart' in window;
  if (isTouchDevice) {
    gsap.set(cursor, { display: 'none' });
  } else {
    // Setup after DOM is ready
    setTimeout(setupMagneticElements, 3000);
  }
}
