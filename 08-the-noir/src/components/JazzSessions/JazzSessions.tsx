import { useScrollTrigger } from '../../hooks/useScrollTrigger';
import { JAZZ_SESSIONS } from '../../utils/constants';
import './JazzSessions.scss';

export default function JazzSessions() {
  const sectionRef = useScrollTrigger<HTMLElement>();

  return (
    <section className="jazz" id="jazz" ref={sectionRef}>
      <div className="jazz__container">
        <div className="jazz__header reveal">
          <span className="jazz__label">Live Music</span>
          <h2 className="jazz__title">
            Jazz After<br />Dark
          </h2>
          <div className="jazz__divider" />
        </div>

        <div className="jazz__layout">
          <div className="jazz__vinyl">
            <div className="jazz__vinyl-outer">
              <div className="jazz__vinyl-inner">
                <div className="jazz__vinyl-label">
                  <span className="jazz__vinyl-label-text">THE</span>
                  <span className="jazz__vinyl-label-noir">NOIR</span>
                </div>
              </div>
              <div className="jazz__vinyl-groove jazz__vinyl-groove--1" />
              <div className="jazz__vinyl-groove jazz__vinyl-groove--2" />
              <div className="jazz__vinyl-groove jazz__vinyl-groove--3" />
            </div>
            <div className="jazz__vinyl-reflection" />
          </div>

          <div className="jazz__sessions">
            {JAZZ_SESSIONS.map((session, i) => (
              <div key={i} className="jazz__session reveal">
                <div className="jazz__session-time">
                  <span className="jazz__session-day">{session.date}</span>
                  <span className="jazz__session-hours">{session.time}</span>
                </div>
                <div className="jazz__session-info">
                  <span className="jazz__session-type">{session.type}</span>
                  <h3 className="jazz__session-artist">{session.artist}</h3>
                </div>
                <div className="jazz__session-line" />
              </div>
            ))}
          </div>
        </div>

        <div className="jazz__waveform reveal">
          <div className="jazz__waveform-bars">
            {Array.from({ length: 30 }, (_, i) => (
              <div
                key={i}
                className="jazz__waveform-bar"
                style={{
                  animationDelay: `${i * 0.05}s`,
                  height: `${Math.random() * 16 + 4}px`,
                }}
              />
            ))}
          </div>
          <span className="jazz__waveform-label">Now Playing — The Midnight Quartet</span>
        </div>
      </div>

      <div className="jazz__bg" aria-hidden="true" />
    </section>
  );
}
