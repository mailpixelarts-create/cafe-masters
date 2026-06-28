import './Footer.scss';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__logo-mark">◆</span>
            <span className="footer__logo-text">THE EMBASSY</span>
            <p className="footer__tagline">International Cultural Café & Diplomatic House</p>
          </div>

          <div className="footer__links-grid">
            <div className="footer__col">
              <h4 className="footer__col-title caption">Visit</h4>
              <ul className="footer__col-list">
                <li><a href="#spaces">Signature Spaces</a></li>
                <li><a href="#coffee">Coffee Program</a></li>
                <li><a href="#reading-room">Reading Room</a></li>
                <li><a href="#calendar">Cultural Calendar</a></li>
              </ul>
            </div>

            <div className="footer__col">
              <h4 className="footer__col-title caption">Connect</h4>
              <ul className="footer__col-list">
                <li><a href="#journal">Journal</a></li>
                <li><a href="#reservation">Reservations</a></li>
                <li><a href="#">Private Events</a></li>
                <li><a href="#">Press Inquiries</a></li>
              </ul>
            </div>

            <div className="footer__col">
              <h4 className="footer__col-title caption">Follow</h4>
              <ul className="footer__col-list">
                <li><a href="#">Instagram</a></li>
                <li><a href="#">Twitter</a></li>
                <li><a href="#">LinkedIn</a></li>
                <li><a href="#">Newsletter</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__divider" />

        <div className="footer__bottom">
          <div className="footer__credits">
            <p className="footer__credit">
              © 2026 Norman James. All rights reserved.
            </p>
            <p className="footer__credit">
              Made with <span className="footer__heart">♥</span> by <strong>Empathy Studio</strong> +91 9833274308
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
