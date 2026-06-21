import { useEffect, useRef, useState } from 'react';
import { revealOnScroll, revealTextOnScroll } from '../../animations/sections';
import './Reservation.scss';

export default function Reservation() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    space: '',
    message: '',
  });

  useEffect(() => {
    if (headingRef.current) revealTextOnScroll(headingRef.current);
    if (formRef.current) revealOnScroll(formRef.current, { y: 40, delay: 0.3 });
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <section className="reservation" id="reservation">
      <div className="container">
        <div className="reservation__grid">
          <div className="reservation__info">
            <span className="reservation__label label">Reserve</span>
            <h2 className="reservation__heading" ref={headingRef}>
              Your table awaits.
            </h2>
            <p className="reservation__description">
              Reserve your place at The Embassy. Whether for a quiet morning
              coffee, an afternoon in the library, or an evening of cultural
              exchange — we look forward to welcoming you.
            </p>

            <div className="reservation__details">
              <div className="reservation__detail">
                <span className="reservation__detail-label caption">Address</span>
                <span className="reservation__detail-value">12 Embassy Row, London SW1A 2AA</span>
              </div>
              <div className="reservation__detail">
                <span className="reservation__detail-label caption">Hours</span>
                <span className="reservation__detail-value">Monday — Sunday: 7:00 AM — 11:00 PM</span>
              </div>
              <div className="reservation__detail">
                <span className="reservation__detail-label caption">Contact</span>
                <span className="reservation__detail-value">+44 20 7946 0958</span>
              </div>
              <div className="reservation__detail">
                <span className="reservation__detail-label caption">Email</span>
                <span className="reservation__detail-value">reserve@theembassy.cafe</span>
              </div>
            </div>
          </div>

          <form className="reservation__form" ref={formRef} onSubmit={handleSubmit}>
            <div className="reservation__field">
              <label className="reservation__field-label caption" htmlFor="name">Full Name</label>
              <input
                className="reservation__field-input"
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>

            <div className="reservation__field">
              <label className="reservation__field-label caption" htmlFor="email">Email</label>
              <input
                className="reservation__field-input"
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
              />
            </div>

            <div className="reservation__row">
              <div className="reservation__field">
                <label className="reservation__field-label caption" htmlFor="date">Date</label>
                <input
                  className="reservation__field-input"
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="reservation__field">
                <label className="reservation__field-label caption" htmlFor="time">Time</label>
                <select
                  className="reservation__field-select"
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select time</option>
                  <option value="07:00">7:00 AM</option>
                  <option value="08:00">8:00 AM</option>
                  <option value="09:00">9:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="13:00">1:00 PM</option>
                  <option value="14:00">2:00 PM</option>
                  <option value="15:00">3:00 PM</option>
                  <option value="16:00">4:00 PM</option>
                  <option value="17:00">5:00 PM</option>
                  <option value="18:00">6:00 PM</option>
                  <option value="19:00">7:00 PM</option>
                  <option value="20:00">8:00 PM</option>
                  <option value="21:00">9:00 PM</option>
                </select>
              </div>
            </div>

            <div className="reservation__row">
              <div className="reservation__field">
                <label className="reservation__field-label caption" htmlFor="guests">Guests</label>
                <select
                  className="reservation__field-select"
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>
              <div className="reservation__field">
                <label className="reservation__field-label caption" htmlFor="space">Preferred Space</label>
                <select
                  className="reservation__field-select"
                  id="space"
                  name="space"
                  value={formData.space}
                  onChange={handleChange}
                >
                  <option value="">No preference</option>
                  <option value="grand-hall">The Grand Hall</option>
                  <option value="library">The Library</option>
                  <option value="garden">The Garden</option>
                  <option value="salon">The Salon</option>
                </select>
              </div>
            </div>

            <div className="reservation__field">
              <label className="reservation__field-label caption" htmlFor="message">Special Requests</label>
              <textarea
                className="reservation__field-textarea"
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Any dietary requirements, celebrations, or special requests..."
                rows={3}
              />
            </div>

            <button type="submit" className="reservation__submit">
              <span>Confirm Reservation</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </button>

            <p className="reservation__note">
              You will receive a confirmation email within 2 hours. For urgent requests, please call.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
