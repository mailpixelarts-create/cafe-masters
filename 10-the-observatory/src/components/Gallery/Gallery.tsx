import { useRef, useState } from 'react';
import './Gallery.scss';

const GALLERY_ITEMS = [
  { id: 1, title: 'The Glass Dome at Dawn', category: 'Architecture', color: '#4B6FFF', image: '/images/01_glass_dome_at_dawn.jpg' },
  { id: 2, title: 'Nebula Pour', category: 'Cocktails', color: '#6A4FFF', image: '/images/02_nebula_pour.jpg' },
  { id: 3, title: 'Stellar Latte Art', category: 'Craft', color: '#F6D37A', image: '/images/03_stellar_latte_art.jpg' },
  { id: 4, title: 'Constellation Menu', category: 'Design', color: '#75D9FF', image: '/images/04_constellation_menu.jpg' },
  { id: 5, title: 'Moonlight Roast', category: 'Coffee', color: '#DDE4EE', image: '/images/05_moonlight_roast.jpg' },
  { id: 6, title: 'The Telescope Bar', category: 'Interior', color: '#4B6FFF', image: '/images/06_telescope_bar.jpg' },
  { id: 7, title: 'Dark Matter Cold Brew', category: 'Coffee', color: '#1a1a2e', image: '/images/07_dark_matter_cold_brew.jpg' },
  { id: 8, title: 'Galaxy Floor Mosaic', category: 'Architecture', color: '#6A4FFF', image: '/images/08_galaxy_floor_mosaic.jpg' },
  { id: 9, title: 'Orion Espresso', category: 'Coffee', color: '#F6D37A', image: '/images/09_orion_espresso.jpg' },
  { id: 10, title: 'Aurora Borealis Ceiling', category: 'Interior', color: '#75D9FF', image: '/images/10_aurora_borealis_ceiling.jpg' },
  { id: 11, title: 'Solar Flare Glassware', category: 'Design', color: '#F6D37A', image: '/images/11_solar_flare_glassware.jpg' },
  { id: 12, title: 'The Void Chamber', category: 'Architecture', color: '#060914', image: '/images/12_void_chamber.jpg' },
  { id: 13, title: 'Lunar Surface Table', category: 'Interior', color: '#DDE4EE', image: '/images/13_lunar_surface_table.jpg' },
  { id: 14, title: 'Meteor Shower Special', category: 'Cocktails', color: '#6A4FFF', image: '/images/14_meteor_shower_special.jpg' },
  { id: 15, title: 'The Final Sip', category: 'Mood', color: '#4B6FFF', image: '/images/15_the_final_sip.jpg' },
];

function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedItem, setSelectedItem] = useState<typeof GALLERY_ITEMS[0] | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const categories = ['All', ...new Set(GALLERY_ITEMS.map((item) => item.category))];
  const filtered = activeFilter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section className="gallery section-padding" id="gallery">
      <div className="container">
        <div className="gallery__header" data-reveal>
          <span className="gallery__label">Gallery</span>
          <h2 className="gallery__title">
            Visual<br />
            <em>Ephemera</em>
          </h2>
          <p className="gallery__subtitle">
            15 cinematic renders capturing the atmosphere of THE OBSERVATORY —
            each frame a portal into our celestial world.
          </p>
        </div>

        <div className="gallery__filters" data-reveal>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`gallery__filter ${activeFilter === cat ? 'gallery__filter--active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="gallery__grid" ref={containerRef}>
          {filtered.map((item, i) => (
            <div
              key={item.id}
              className={`gallery__item gallery__item--${(i % 3) + 1}`}
              data-reveal
              style={{ '--item-color': item.color, '--item-delay': `${i * 0.05}s` } as React.CSSProperties}
              onClick={() => setSelectedItem(item)}
            >
              <div className="gallery__item-visual">
                <img src={item.image} alt={item.title} className="gallery__item-image" loading="lazy" />
                <div className="gallery__item-overlay" />
                <div className="gallery__item-shine" />
              </div>

              <div className="gallery__item-info">
                <span className="gallery__item-category">{item.category}</span>
                <h3 className="gallery__item-title">{item.title}</h3>
              </div>

              <span className="gallery__item-number">
                {String(item.id).padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div className="gallery__modal" onClick={() => setSelectedItem(null)}>
          <div className="gallery__modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
            <button className="gallery__modal-close" onClick={() => setSelectedItem(null)}>✕</button>
            <div className="gallery__modal-visual">
              <img src={selectedItem.image} alt={selectedItem.title} className="gallery__modal-image" />
            </div>
            <div className="gallery__modal-info">
              <span className="gallery__modal-category">{selectedItem.category}</span>
              <h3 className="gallery__modal-title">{selectedItem.title}</h3>
              <span className="gallery__modal-number">Render {String(selectedItem.id).padStart(2, '0')} of 15</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;
