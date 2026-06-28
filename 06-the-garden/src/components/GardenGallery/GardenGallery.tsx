import { useEffect, useRef } from 'react';
import './GardenGallery.scss';

const galleryItems = [
  { id: 1, type: 'large', title: 'The Glasshouse', image: '/images/01-the-glasshouse.jpg' },
  { id: 2, type: 'tall', title: 'Morning Light', image: '/images/02-morning-light.jpg' },
  { id: 3, type: 'wide', title: 'Botanical Corner', image: '/images/03-botanical-corner.jpg' },
  { id: 4, type: 'normal', title: 'Coffee Art', image: '/images/04-coffee-art.jpg' },
  { id: 5, type: 'tall', title: 'Water Feature', image: '/images/05-water-feature.jpg' },
  { id: 6, type: 'normal', title: 'Pastry Display', image: '/images/06-pastry-display.jpg' },
  { id: 7, type: 'wide', title: 'The Garden View', image: '/images/07-garden-view.jpg' },
  { id: 8, type: 'normal', title: 'Evening Glow', image: '/images/08-evening-glow.jpg' },
  { id: 9, type: 'large', title: 'Greenhouse Bar', image: '/images/09-greenhouse-bar.jpg' },
  { id: 10, type: 'normal', title: 'Leaf Detail', image: '/images/10-leaf-detail.jpg' },
  { id: 11, type: 'tall', title: 'Stone Path', image: '/images/11-stone-path.jpg' },
  { id: 12, type: 'wide', title: 'Rooftop Garden', image: '/images/12-rooftop-garden.jpg' },
];

const GardenGallery = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.05 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="garden-gallery section" id="gallery">
      <div className="container">
        <div className="garden-gallery__header reveal">
          <span className="garden-gallery__label">Gallery</span>
          <h2 className="garden-gallery__title">
            Moments captured in<br />
            <span className="gold-accent">glass and green</span>
          </h2>
        </div>

        <div className="garden-gallery__masonry">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              className={`garden-gallery__item garden-gallery__item--${item.type} reveal`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="garden-gallery__image-mask">
                <img
                  src={item.image}
                  alt={item.title}
                  className="garden-gallery__image"
                  loading="lazy"
                />
                <div className="garden-gallery__light-leak" />
              </div>
              <div className="garden-gallery__item-overlay">
                <span className="garden-gallery__item-number">
                  {String(item.id).padStart(2, '0')}
                </span>
                <h3 className="garden-gallery__item-title">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GardenGallery;
