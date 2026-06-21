import { useEffect, useRef } from 'react';
import { staggerRevealOnScroll, revealOnScroll } from '../../animations/sections';
import { EVENTS } from '../../utils/constants';
import './CulturalCalendar.scss';

export default function CulturalCalendar() {
  const headerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headerRef.current) revealOnScroll(headerRef.current, { y: 50 });
    if (timelineRef.current) {
      const items = Array.from(timelineRef.current.querySelectorAll('.calendar__event'));
      staggerRevealOnScroll(items as HTMLElement[], { y: 50, stagger: 0.12 });
    }
  }, []);

  return (
    <section className="calendar" id="calendar">
      <div className="container">
        <div className="calendar__header" ref={headerRef}>
          <span className="calendar__label label">Cultural Calendar</span>
          <h2 className="calendar__title">
            A season of <em>meaningful</em> encounters.
          </h2>
          <p className="calendar__description">
            From diplomatic salons to ceramic workshops, our calendar is a
            curated programme of cultural experiences designed to inspire,
            connect, and elevate.
          </p>
        </div>

        <div className="calendar__timeline" ref={timelineRef}>
          <div className="calendar__line" />

          {EVENTS.map((event, i) => (
            <article key={event.title} className="calendar__event">
              <div className="calendar__event-marker">
                <span className="calendar__event-dot" />
                <span className="calendar__event-index caption">0{i + 1}</span>
              </div>

              <div className="calendar__event-content">
                <div className="calendar__event-header">
                  <span className="calendar__event-date">{event.date}</span>
                  <span className="calendar__event-time">{event.time}</span>
                </div>
                <h3 className="calendar__event-title">{event.title}</h3>
                <span className="calendar__event-subtitle">{event.subtitle}</span>
                <p className="calendar__event-description">{event.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="calendar__cta">
          <a href="#reservation" className="calendar__btn">
            <span>View Full Calendar</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
