import { useScrollTrigger } from '../../hooks/useScrollTrigger';
import './Contact.scss';

export default function Contact() {
  const sectionRef = useScrollTrigger<HTMLElement>();

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <div className="contact__container">
        <div className="contact__header reveal">
          <span className="contact__label">Connect</span>
          <h2 className="contact__title">
            Reach Into<br />The Darkness
          </h2>
          <div className="contact__divider" />
        </div>

        <div className="contact__grid">
          <div className="contact__element reveal">
            <span className="contact__element-label">General Inquiries</span>
            <a href="mailto:hello@thenoir.lounge" className="contact__element-value">
              hello@thenoir.lounge
            </a>
          </div>

          <div className="contact__element reveal">
            <span className="contact__element-label">Reservations</span>
            <a href="mailto:reservations@thenoir.lounge" className="contact__element-value">
              reservations@thenoir.lounge
            </a>
          </div>

          <div className="contact__element reveal">
            <span className="contact__element-label">Private Events</span>
            <a href="mailto:events@thenoir.lounge" className="contact__element-value">
              events@thenoir.lounge
            </a>
          </div>

          <div className="contact__element reveal">
            <span className="contact__element-label">Press & Media</span>
            <a href="mailto:press@thenoir.lounge" className="contact__element-value">
              press@thenoir.lounge
            </a>
          </div>

          <div className="contact__element reveal">
            <span className="contact__element-label">Follow</span>
            <div className="contact__socials">
              <a href="#" className="contact__social">Instagram</a>
              <a href="#" className="contact__social">Twitter</a>
              <a href="#" className="contact__social">TikTok</a>
            </div>
          </div>

          <div className="contact__element reveal">
            <span className="contact__element-label">Membership</span>
            <a href="#reservations" className="contact__element-value">
              Apply for membership
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
