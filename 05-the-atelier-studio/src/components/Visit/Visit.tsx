import { VISIT_IMAGES } from '../../utils/constants';
import './Visit.scss';

export default function Visit() {
  return (
    <section id="visit" className="visit section">
      <div className="container">
        <div className="visit__header">
          <span className="section-label">08 — Visit the Studio</span>
          <h2 className="visit__heading">
            Find us in the<br />
            <em>creative quarter</em>.
          </h2>
        </div>

        <div className="visit__content">
          <div className="visit__info">
            <div className="visit__detail">
              <h3 className="visit__detail-title">Address</h3>
              <p className="visit__detail-text">
                42 Blueprint Lane<br />
                Design District<br />
                London EC2A 4QR
              </p>
            </div>
            <div className="visit__detail">
              <h3 className="visit__detail-title">Hours</h3>
              <p className="visit__detail-text">
                Monday — Friday: 7:00 — 19:00<br />
                Saturday — Sunday: 8:00 — 18:00<br />
                <span className="visit__detail-note">Workshop hours by appointment</span>
              </p>
            </div>
            <div className="visit__detail">
              <h3 className="visit__detail-title">Contact</h3>
              <p className="visit__detail-text">
                studio@theaphelion.cafe<br />
                +44 (0)20 7946 0123<br />
                <span className="visit__detail-note">@theaphelion.london</span>
              </p>
            </div>
          </div>

          <div className="visit__images">
            <div className="visit__image-item visit__image-item--main">
              <img src={VISIT_IMAGES[0]} alt="Studio entrance" loading="lazy" />
              <span className="visit__image-label">Studio Entrance</span>
            </div>
            <div className="visit__image-item">
              <img src={VISIT_IMAGES[1]} alt="Design gallery" loading="lazy" />
              <span className="visit__image-label">Design Gallery</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
