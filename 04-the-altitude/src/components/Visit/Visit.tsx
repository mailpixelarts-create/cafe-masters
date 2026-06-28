import { useRevealOnScroll } from '../../hooks/useScrollTrigger';
import './Visit.scss';

export default function Visit() {
  const sectionRef = useRevealOnScroll();

  return (
    <section className="visit section" id="visit" ref={sectionRef}>
      <div className="container">
        <div className="visit__grid">
          <div className="visit__info">
            <span className="visit__label reveal">Plan Your Visit</span>
            <h2 className="visit__title reveal section__title">
              Reach the<br />Altitude
            </h2>
            <p className="visit__desc reveal">
              THE ALTITUDE sits at 3,200 meters above sea level.
              Accessible by mountain trail or private cable car.
              Reservations highly recommended.
            </p>

            <div className="visit__details reveal">
              <div className="visit__detail">
                <span className="visit__detail-label">Location</span>
                <span className="visit__detail-value">Summit Ridge, 3200m<br />Alpine Observatory District</span>
              </div>
              <div className="visit__detail">
                <span className="visit__detail-label">Hours</span>
                <span className="visit__detail-value">Dawn Service: 5:30 AM<br />Day Service: 9:00 AM - 6:00 PM<br />Sunset Ritual: 4:00 PM</span>
              </div>
              <div className="visit__detail">
                <span className="visit__detail-label">Access</span>
                <span className="visit__detail-value">Cable Car: 15 min from base<br />Mountain Trail: 2.5 hrs<br />Private Helicopter: 8 min</span>
              </div>
              <div className="visit__detail">
                <span className="visit__detail-label">Contact</span>
                <span className="visit__detail-value">+41 27 000 0000<br />hello@thealtitude.ch</span>
              </div>
            </div>
          </div>

          <div className="visit__visual reveal-scale">
            <div className="visit__image-frame">
              <img
                className="visit__image"
                src="/images/08_cable_car.png"
                alt="Cable car approaching the mountain summit cafe"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
