import { useState, FormEvent } from 'react';
import { useScrollTrigger } from '../../hooks/useScrollTrigger';
import './Reservations.scss';

export default function Reservations() {
  const sectionRef = useScrollTrigger<HTMLElement>();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    room: 'none',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="reservations" id="reservations" ref={sectionRef}>
      <div className="reservations__container">
        <div className="reservations__header reveal">
          <span className="reservations__label">Reservations</span>
          <h2 className="reservations__title">
            Secure Your<br />Place in Shadow
          </h2>
          <div className="reservations__divider" />
        </div>

        <div className="reservations__layout">
          <div className="reservations__info reveal">
            <div className="reservations__detail">
              <span className="reservations__detail-label">Hours</span>
              <span className="reservations__detail-value">Mon–Thu: 5PM–12AM</span>
              <span className="reservations__detail-value">Fri–Sat: 5PM–2AM</span>
              <span className="reservations__detail-value">Sun: 4PM–11PM</span>
            </div>
            <div className="reservations__detail">
              <span className="reservations__detail-label">Location</span>
              <span className="reservations__detail-value">Beneath the surface</span>
              <span className="reservations__detail-value">Exact address revealed upon reservation</span>
            </div>
            <div className="reservations__detail">
              <span className="reservations__detail-label">Dress Code</span>
              <span className="reservations__detail-value">Dark. Refined. Intentional.</span>
            </div>
            <div className="reservations__detail">
              <span className="reservations__detail-label">Contact</span>
              <span className="reservations__detail-value">reservations@thenoir.lounge</span>
              <span className="reservations__detail-value">+1 (212) 555-NOIR</span>
            </div>
          </div>

          <div className="reservations__form-container reveal">
            {submitted ? (
              <div className="reservations__success">
                <div className="reservations__success-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="11" stroke="#B48A4A" strokeWidth="1" />
                    <path d="M8 12l3 3 5-5" stroke="#B48A4A" strokeWidth="1" strokeLinecap="round" />
                  </svg>
                </div>
                <h3>Reservation Requested</h3>
                <p>We will confirm your reservation within 24 hours. The darkness awaits.</p>
              </div>
            ) : (
              <form className="reservations__form" onSubmit={handleSubmit}>
                <div className="reservations__field">
                  <label className="reservations__field-label" htmlFor="res-name">Name</label>
                  <input
                    id="res-name"
                    type="text"
                    className="reservations__input"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="reservations__field">
                  <label className="reservations__field-label" htmlFor="res-email">Email</label>
                  <input
                    id="res-email"
                    type="email"
                    className="reservations__input"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="reservations__row">
                  <div className="reservations__field">
                    <label className="reservations__field-label" htmlFor="res-date">Date</label>
                    <input
                      id="res-date"
                      type="date"
                      className="reservations__input"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                    />
                  </div>
                  <div className="reservations__field">
                    <label className="reservations__field-label" htmlFor="res-time">Time</label>
                    <select
                      id="res-time"
                      className="reservations__input"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      required
                    >
                      <option value="">Select time</option>
                      <option value="17:00">5:00 PM</option>
                      <option value="17:30">5:30 PM</option>
                      <option value="18:00">6:00 PM</option>
                      <option value="18:30">6:30 PM</option>
                      <option value="19:00">7:00 PM</option>
                      <option value="19:30">7:30 PM</option>
                      <option value="20:00">8:00 PM</option>
                      <option value="20:30">8:30 PM</option>
                      <option value="21:00">9:00 PM</option>
                      <option value="21:30">9:30 PM</option>
                      <option value="22:00">10:00 PM</option>
                    </select>
                  </div>
                </div>

                <div className="reservations__row">
                  <div className="reservations__field">
                    <label className="reservations__field-label" htmlFor="res-guests">Guests</label>
                    <select
                      id="res-guests"
                      className="reservations__input"
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
                      ))}
                    </select>
                  </div>
                  <div className="reservations__field">
                    <label className="reservations__field-label" htmlFor="res-room">Room</label>
                    <select
                      id="res-room"
                      className="reservations__input"
                      value={formData.room}
                      onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                    >
                      <option value="none">Main Lounge</option>
                      <option value="vault">The Vault</option>
                      <option value="parlor">The Parlor</option>
                      <option value="cellar">The Cellar</option>
                    </select>
                  </div>
                </div>

                <div className="reservations__field">
                  <label className="reservations__field-label" htmlFor="res-message">Special Requests</label>
                  <textarea
                    id="res-message"
                    className="reservations__input reservations__textarea"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={3}
                  />
                </div>

                <button type="submit" className="reservations__submit">
                  <span>Request Reservation</span>
                  <div className="reservations__submit-line" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
