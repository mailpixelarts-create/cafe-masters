import { WORKSHOP_IMAGES } from '../../utils/constants';
import './TheWorkshop.scss';

const TOOLS = [
  {
    name: 'Hand Grinder',
    description: 'Precision-milled burrs for consistent particle size.',
  },
  {
    name: 'Pour Over Dripper',
    description: 'Ceramic wave dripper for optimal extraction geometry.',
  },
  {
    name: 'Scale',
    description: '0.1g accuracy for recipe precision.',
  },
  {
    name: 'Kettle',
    description: 'Gooseneck spout for controlled flow rate.',
  },
];

export default function TheWorkshop() {
  return (
    <section id="workshop" className="workshop section">
      <div className="container">
        <div className="workshop__header">
          <span className="section-label">05 — The Workshop</span>
          <h2 className="workshop__heading">
            Tools of the<br />
            <em>craft</em>.
          </h2>
          <p className="workshop__intro">
            Every tool in our workshop has been selected for its precision, beauty, and
            contribution to the final composition. These are instruments of extraction.
          </p>
        </div>

        <div className="workshop__hero-image">
          <img src={WORKSHOP_IMAGES.hero} alt="Workshop tools on concrete surface" loading="lazy" />
        </div>

        <div className="workshop__gallery">
          <div className="workshop__gallery-item">
            <img src={WORKSHOP_IMAGES.library} alt="Materials library" loading="lazy" />
            <span className="workshop__gallery-label">Materials Library</span>
          </div>
          <div className="workshop__gallery-item">
            <img src={WORKSHOP_IMAGES.detail} alt="Workbench detail" loading="lazy" />
            <span className="workshop__gallery-label">Workbench Detail</span>
          </div>
        </div>

        <div className="workshop__bench">
          <div className="workbench">
            {/* Workbench surface */}
            <div className="workbench__surface">
              <div className="workbench__surface-grain" />
            </div>

            {/* Objects on bench */}
            <div className="workbench__objects">
              {TOOLS.map((tool, index) => (
                <div key={tool.name} className="workshop__object" style={{ animationDelay: `${index * 0.2}s` }}>
                  <div className="workshop__object-info">
                    <h3 className="workshop__object-name">{tool.name}</h3>
                    <p className="workshop__object-description">{tool.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dimension lines */}
          <div className="workshop__dimensions">
            <div className="workshop__dimension workshop__dimension--width">
              <span>2400mm</span>
              <div className="workshop__dimension-line" />
            </div>
            <div className="workshop__dimension workshop__dimension--height">
              <span>900mm</span>
              <div className="workshop__dimension-line" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
