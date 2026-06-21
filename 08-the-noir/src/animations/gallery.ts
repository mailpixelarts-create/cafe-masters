import gsap from 'gsap';

export function initGalleryAnimations(): void {
  const images = document.querySelectorAll('.gallery__image-wrapper');

  images.forEach((img, i) => {
    gsap.fromTo(
      img,
      { opacity: 0, scale: 1.1 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        delay: i * 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: img,
          start: 'top 80%',
        },
      }
    );
  });
}

export function initImageStacking(): void {
  const container = document.querySelector('.gallery__stack');
  if (!container) return;

  const items = container.querySelectorAll('.gallery__stack-item');
  let currentZ = items.length;

  window.addEventListener('scroll', () => {
    const rect = container.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (rect.top < windowHeight && rect.bottom > 0) {
      const progress = Math.max(0, Math.min(1, (windowHeight - rect.top) / (windowHeight + rect.height)));

      items.forEach((item, i) => {
        const itemProgress = Math.max(0, Math.min(1, (progress - i * 0.1) / 0.3));
        const scale = 1 - itemProgress * 0.05;
        const translateY = itemProgress * -20;
        const zIndex = currentZ - i;

        gsap.set(item, {
          scale,
          y: translateY,
          zIndex,
          opacity: 1 - itemProgress * 0.3,
        });
      });
    }
  });
}

export function initSpotlightEffect(): void {
  const gallery = document.querySelector('.gallery');
  if (!gallery) return;

  const spotlight = document.createElement('div');
  spotlight.className = 'gallery__spotlight';
  gallery.appendChild(spotlight);

  gallery.addEventListener('mousemove', (e) => {
    const rect = gallery.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    gsap.to(spotlight, {
      x,
      y,
      duration: 0.3,
      ease: 'power2.out',
    });
  });

  gallery.addEventListener('mouseleave', () => {
    gsap.to(spotlight, {
      opacity: 0,
      duration: 0.5,
    });
  });

  gallery.addEventListener('mouseenter', () => {
    gsap.to(spotlight, {
      opacity: 1,
      duration: 0.5,
    });
  });
}
