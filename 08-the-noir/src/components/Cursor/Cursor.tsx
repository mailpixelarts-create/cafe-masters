import { useEffect } from 'react';
import { initCursorAnimation } from '../../animations/cursor';
import './Cursor.scss';

export default function Cursor() {
  useEffect(() => {
    initCursorAnimation();
  }, []);

  return (
    <div className="cursor">
      <div className="cursor__dot" />
      <div className="cursor__ring" />
      <div className="cursor__glow" />
      <div className="cursor__trail">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className={`cursor__trail-particle cursor__trail-particle--${i + 1}`} />
        ))}
      </div>
    </div>
  );
}
