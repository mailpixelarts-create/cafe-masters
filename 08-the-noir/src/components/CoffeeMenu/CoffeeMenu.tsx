import { useScrollTrigger } from '../../hooks/useScrollTrigger';
import { MENU_CATEGORIES } from '../../utils/constants';
import './CoffeeMenu.scss';

export default function CoffeeMenu() {
  const sectionRef = useScrollTrigger<HTMLElement>();

  return (
    <section className="coffee-menu" id="menu" ref={sectionRef}>
      <div className="coffee-menu__container">
        <div className="coffee-menu__header reveal">
          <span className="coffee-menu__label">The Menu</span>
          <h2 className="coffee-menu__title">
            Curated for<br />The Discerning
          </h2>
          <div className="coffee-menu__divider" />
        </div>

        <div className="coffee-menu__grid">
          {MENU_CATEGORIES.map((category, i) => (
            <div key={category.title} className="coffee-menu__category reveal">
              <div className="coffee-menu__category-header">
                <span className="coffee-menu__category-number">0{i + 1}</span>
                <h3 className="coffee-menu__category-title">{category.title}</h3>
                <div className="coffee-menu__category-line" />
              </div>

              <ul className="coffee-menu__items">
                {category.items.map((item) => (
                  <li key={item.name} className="coffee-menu__item">
                    <div className="coffee-menu__item-main">
                      <span className="coffee-menu__item-name">{item.name}</span>
                      <span className="coffee-menu__item-dots" />
                      <span className="coffee-menu__item-price">${item.price}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="coffee-menu__footer reveal">
          <p className="coffee-menu__note">
            All prices in USD. Service charge included.
          </p>
          <div className="coffee-menu__footer-line" />
          <p className="coffee-menu__members">
            Members receive 15% on all offerings
          </p>
        </div>
      </div>
    </section>
  );
}
