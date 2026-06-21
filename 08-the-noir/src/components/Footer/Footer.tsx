import './Footer.scss';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__brand-the">THE</span>
            <span className="footer__brand-noir">NOIR</span>
            <span className="footer__brand-tagline">Underground Coffee Lounge</span>
          </div>

          <div className="footer__columns">
            <div className="footer__column">
              <h4 className="footer__column-title">Visit</h4>
              <ul className="footer__list">
                <li>Mon–Thu: 5PM–12AM</li>
                <li>Fri–Sat: 5PM–2AM</li>
                <li>Sun: 4PM–11PM</li>
              </ul>
            </div>

            <div className="footer__column">
              <h4 className="footer__column-title">Navigate</h4>
              <ul className="footer__list">
                <li><a href="#philosophy">Philosophy</a></li>
                <li><a href="#signature-coffee">Coffee</a></li>
                <li><a href="#gallery">Gallery</a></li>
                <li><a href="#jazz">Jazz</a></li>
                <li><a href="#reservations">Reserve</a></li>
              </ul>
            </div>

            <div className="footer__column">
              <h4 className="footer__column-title">Connect</h4>
              <ul className="footer__list">
                <li><a href="#">Instagram</a></li>
                <li><a href="#">Twitter</a></li>
                <li><a href="#">TikTok</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__divider" />

        <div className="footer__bottom">
          <p className="footer__credit">
            A <span className="footer__credit-highlight">LOOKBOOK Studio</span> Experience
          </p>
          <p className="footer__copyright">
            &copy; {new Date().getFullYear()} Norman James. Made with love by <span className="footer__credit-highlight">Empathy Studio</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
