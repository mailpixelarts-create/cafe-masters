import gsap from 'gsap';

export function initPageTransitions(): void {
  // Barba.js-like transition system for SPA
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      
      const target = document.querySelector(href);
      if (!target) return;
      
      e.preventDefault();
      
      // Create transition overlay
      const overlay = document.createElement('div');
      overlay.className = 'page-transition-overlay';
      overlay.innerHTML = `
        <div class="page-transition-overlay__bg" />
        <div class="page-transition-overlay__content">
          <span class="page-transition-overlay__text">THE NOIR</span>
        </div>
      `;
      document.body.appendChild(overlay);
      
      // Animate in
      const tl = gsap.timeline();
      
      tl.fromTo(overlay.querySelector('.page-transition-overlay__bg'),
        { scaleY: 0 },
        { scaleY: 1, duration: 0.5, ease: 'power4.inOut', transformOrigin: 'bottom' }
      );
      
      tl.fromTo(overlay.querySelector('.page-transition-overlay__text'),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
        '-=0.2'
      );
      
      // Scroll to target
      tl.call(() => {
        target.scrollIntoView({ behavior: 'auto' });
      });
      
      // Animate out
      tl.to(overlay.querySelector('.page-transition-overlay__text'),
        { opacity: 0, y: -20, duration: 0.3, ease: 'power2.in' },
        '+=0.2'
      );
      
      tl.to(overlay.querySelector('.page-transition-overlay__bg'),
        { scaleY: 0, duration: 0.5, ease: 'power4.inOut', transformOrigin: 'top' },
        '-=0.1'
      );
      
      tl.call(() => {
        overlay.remove();
      });
    });
  });
}

export function createSectionTransition(
  outElement: HTMLElement, 
  inElement: HTMLElement
): gsap.Timeline {
  const tl = gsap.timeline();
  
  tl.to(outElement, {
    opacity: 0,
    y: -30,
    duration: 0.4,
    ease: 'power2.in',
  });
  
  tl.fromTo(inElement,
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
    '-=0.1'
  );
  
  return tl;
}

export function createClipTransition(
  outElement: HTMLElement,
  inElement: HTMLElement,
  direction: 'up' | 'down' | 'left' | 'right' = 'up'
): gsap.Timeline {
  const tl = gsap.timeline();
  
  const clipPaths = {
    up: { from: 'inset(0 0 0% 0)', to: 'inset(0 0 100% 0)' },
    down: { from: 'inset(0 0 0% 0)', to: 'inset(100% 0 0 0)' },
    left: { from: 'inset(0 0 0% 0)', to: 'inset(0 100% 0 0)' },
    right: { from: 'inset(0 0 0% 0)', to: 'inset(0 0 0 100%)' },
  };
  
  tl.to(outElement, {
    clipPath: clipPaths[direction].to,
    duration: 0.6,
    ease: 'power4.inOut',
  });
  
  tl.fromTo(inElement,
    { clipPath: clipPaths[direction].from },
    { clipPath: clipPaths[direction].from.replace('0%', '100%').replace('100%', '0%'), duration: 0.6, ease: 'power4.inOut' },
    '-=0.3'
  );
  
  return tl;
}
