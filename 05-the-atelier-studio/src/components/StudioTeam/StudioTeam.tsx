import { TEAM_MEMBERS, TEAM_IMAGES } from '../../utils/constants';
import './StudioTeam.scss';

export default function StudioTeam() {
  return (
    <section id="team" className="team section">
      <div className="container">
        <div className="team__header">
          <span className="section-label">07 — The Studio</span>
          <h2 className="team__heading">
            The minds behind<br />
            <em>the craft</em>.
          </h2>
        </div>

        <div className="team__grid">
          {TEAM_MEMBERS.map((member, index) => (
            <div key={member.name} className="team__member">
              <div className="team__portrait">
                <img
                  src={TEAM_IMAGES[index]}
                  alt={member.name}
                  className="team__portrait-img"
                  loading="lazy"
                />
                <span className="team__member-number">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="team__info">
                <h3 className="team__name">{member.name}</h3>
                <span className="team__role">{member.role}</span>
                <p className="team__bio">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
