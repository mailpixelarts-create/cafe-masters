import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'splittype';

gsap.registerPlugin(ScrollTrigger);

export function initSectionAnimations(): void {
  // Reveal animations with variety
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    const revealType = el.getAttribute('data-reveal') || 'up';
    const delay = parseFloat(el.getAttribute('data-reveal-delay') || '0');

    const fromVars: gsap.TweenVars = { opacity: 0 };
    const toVars: gsap.TweenVars = {
      opacity: 1,
      duration: 1.2,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    };

    switch (revealType) {
      case 'up':
        fromVars.y = 60;
        toVars.y = 0;
        break;
      case 'down':
        fromVars.y = -60;
        toVars.y = 0;
        break;
      case 'left':
        fromVars.x = -80;
        fromVars.rotateZ = -2;
        toVars.x = 0;
        toVars.rotateZ = 0;
        break;
      case 'right':
        fromVars.x = 80;
        fromVars.rotateZ = 2;
        toVars.x = 0;
        toVars.rotateZ = 0;
        break;
      case 'scale':
        fromVars.scale = 0.85;
        fromVars.filter = 'blur(10px)';
        toVars.scale = 1;
        toVars.filter = 'blur(0px)';
        break;
      case 'clip':
        fromVars.clipPath = 'inset(0 0 100% 0)';
        toVars.clipPath = 'inset(0 0 0% 0)';
        toVars.duration = 1.4;
        break;
      case 'fade':
        // Just opacity, no movement
        break;
      default:
        fromVars.y = 40;
        toVars.y = 0;
    }

    gsap.fromTo(el, fromVars, toVars);
  });

  // Split text reveals for headings
  document.querySelectorAll('[data-split-text]').forEach((el) => {
    const split = new SplitType(el as HTMLElement, { types: 'words, lines' });

    gsap.fromTo(split.words, 
      { opacity: 0.15, y: 20 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.03,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  // Line draw animations
  document.querySelectorAll('[data-draw-line]').forEach((el) => {
    gsap.fromTo(el,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.2,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
}

export function animatePhilosophy(): void {
  // Quote reveal with mask
  gsap.fromTo('.philosophy__quote',
    { clipPath: 'inset(0 0 100% 0)', opacity: 0 },
    {
      clipPath: 'inset(0 0 0% 0)',
      opacity: 1,
      duration: 1.4,
      ease: 'power4.inOut',
      scrollTrigger: {
        trigger: '.philosophy__quote',
        start: 'top 70%',
      },
    }
  );

  // Divider draw
  gsap.fromTo('.philosophy__divider',
    { scaleX: 0 },
    {
      scaleX: 1,
      duration: 1,
      ease: 'power3.inOut',
      scrollTrigger: {
        trigger: '.philosophy__divider',
        start: 'top 80%',
      },
    }
  );

  // Staggered text lines
  gsap.fromTo('.philosophy__text-line',
    { opacity: 0, y: 30, rotateX: -10 },
    {
      opacity: 1,
      y: 0,
      rotateX: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.philosophy__text',
        start: 'top 75%',
      },
    }
  );
}

export function animateSignatureCoffee(): void {
  const cards = document.querySelectorAll('.signature-coffee__card');

  cards.forEach((card, i) => {
    // Card enters with slight 3D perspective
    gsap.fromTo(card,
      { 
        opacity: 0, 
        y: 80, 
        rotateX: 8,
        rotateY: i % 2 === 0 ? -3 : 3,
      },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        duration: 1,
        delay: i * 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
        },
      }
    );

    // Image inside card reveals with clip
    const img = card.querySelector('.signature-coffee__image');
    if (img) {
      gsap.fromTo(img,
        { clipPath: 'inset(20% 0 20% 0)' },
        {
          clipPath: 'inset(0% 0 0% 0)',
          duration: 1.2,
          delay: i * 0.12 + 0.2,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
        }
      );
    }
  });
}

export function animateCoffeeMenu(): void {
  const categories = document.querySelectorAll('.coffee-menu__category');

  categories.forEach((cat, i) => {
    // Alternating slide directions
    const direction = i % 2 === 0 ? -1 : 1;
    
    gsap.fromTo(cat,
      { opacity: 0, x: direction * 60, rotateZ: direction * -1 },
      {
        opacity: 1,
        x: 0,
        rotateZ: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cat,
          start: 'top 80%',
        },
      }
    );

    // Menu items stagger in
    const items = cat.querySelectorAll('.coffee-menu__item');
    gsap.fromTo(items,
      { opacity: 0, x: direction * 20 },
      {
        opacity: 1,
        x: 0,
        stagger: 0.06,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: cat,
          start: 'top 75%',
        },
      }
    );
  });
}

export function animatePrivateRooms(): void {
  const rooms = document.querySelectorAll('.private-rooms__card');

  rooms.forEach((room, i) => {
    // Each room card reveals with unique timing
    gsap.fromTo(room,
      { opacity: 0, scale: 0.92, filter: 'blur(8px)' },
      {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: 1.2,
        delay: i * 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: room,
          start: 'top 80%',
        },
      }
    );

    // Features list reveals
    const features = room.querySelectorAll('.private-rooms__feature');
    gsap.fromTo(features,
      { opacity: 0, x: -15 },
      {
        opacity: 1,
        x: 0,
        stagger: 0.08,
        duration: 0.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: room,
          start: 'top 70%',
        },
      }
    );
  });
}

export function animateCoffeeLab(): void {
  const methods = document.querySelectorAll('.coffee-lab__method');

  methods.forEach((method, i) => {
    // Diagonal entry
    gsap.fromTo(method,
      { opacity: 0, x: i % 2 === 0 ? -40 : 40, y: 30 },
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 1,
        delay: i * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: method,
          start: 'top 85%',
        },
      }
    );

    // Data points pulse in
    const dataPoints = method.querySelectorAll('.coffee-lab__data');
    gsap.fromTo(dataPoints,
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        stagger: 0.1,
        duration: 0.6,
        ease: 'back.out(1.5)',
        scrollTrigger: {
          trigger: method,
          start: 'top 75%',
        },
      }
    );
  });
}

export function animateReservations(): void {
  // Form reveals with clip-path
  gsap.fromTo('.reservations__form',
    { clipPath: 'inset(5% 5% 5% 5%)', opacity: 0 },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      opacity: 1,
      duration: 1.4,
      ease: 'power4.inOut',
      scrollTrigger: {
        trigger: '.reservations__form',
        start: 'top 75%',
      },
    }
  );

  // Form fields stagger
  const fields = document.querySelectorAll('.reservations__field');
  gsap.fromTo(fields,
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      stagger: 0.08,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.reservations__form',
        start: 'top 65%',
      },
    }
  );
}

export function animateContact(): void {
  const elements = document.querySelectorAll('.contact__element');

  elements.forEach((el, i) => {
    // Scale reveal with slight rotation
    gsap.fromTo(el,
      { opacity: 0, scale: 0.9, rotateZ: i % 2 === 0 ? -2 : 2 },
      {
        opacity: 1,
        scale: 1,
        rotateZ: 0,
        duration: 0.8,
        delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
        },
      }
    );
  });
}
