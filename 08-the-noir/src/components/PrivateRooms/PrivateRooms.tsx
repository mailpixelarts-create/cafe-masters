import { useState } from 'react';
import { useScrollTrigger } from '../../hooks/useScrollTrigger';
import { PRIVATE_ROOMS } from '../../utils/constants';
import './PrivateRooms.scss';

export default function PrivateRooms() {
  const sectionRef = useScrollTrigger<HTMLElement>();
  const [activeRoom, setActiveRoom] = useState(0);

  return (
    <section className="private-rooms" id="rooms" ref={sectionRef}>
      <div className="private-rooms__container">
        <div className="private-rooms__header reveal">
          <span className="private-rooms__label">Private Spaces</span>
          <h2 className="private-rooms__title">
            Your Own<br />World Below
          </h2>
          <div className="private-rooms__divider" />
        </div>

        <div className="private-rooms__layout">
          <div className="private-rooms__3d">
            <div className="private-rooms__room-preview">
              <div className="private-rooms__room-floor" />
              <div className="private-rooms__room-walls">
                <div className="private-rooms__room-wall private-rooms__room-wall--back" />
                <div className="private-rooms__room-wall private-rooms__room-wall--left" />
                <div className="private-rooms__room-wall private-rooms__room-wall--right" />
              </div>
              <div className="private-rooms__room-light" />
              <div className="private-rooms__room-furniture">
                <div className="private-rooms__room-table" />
                <div className="private-rooms__room-chair private-rooms__room-chair--1" />
                <div className="private-rooms__room-chair private-rooms__room-chair--2" />
              </div>
            </div>
            <div className="private-rooms__room-label">
              <span className="private-rooms__room-name">{PRIVATE_ROOMS[activeRoom].name}</span>
              <span className="private-rooms__room-capacity">{PRIVATE_ROOMS[activeRoom].capacity}</span>
            </div>
          </div>

          <div className="private-rooms__list">
            {PRIVATE_ROOMS.map((room, i) => (
              <button
                key={room.name}
                className={`private-rooms__card reveal ${activeRoom === i ? 'private-rooms__card--active' : ''}`}
                onClick={() => setActiveRoom(i)}
              >
                <div className="private-rooms__card-header">
                  <span className="private-rooms__card-number">0{i + 1}</span>
                  <h3 className="private-rooms__card-name">{room.name}</h3>
                </div>
                <p className="private-rooms__card-description">{room.description}</p>
                <div className="private-rooms__card-features">
                  {room.features.map((feature) => (
                    <span key={feature} className="private-rooms__card-feature">{feature}</span>
                  ))}
                </div>
                <div className="private-rooms__card-line" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
