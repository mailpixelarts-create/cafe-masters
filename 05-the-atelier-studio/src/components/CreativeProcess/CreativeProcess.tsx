import { PROCESS_IMAGES } from '../../utils/constants';
import './CreativeProcess.scss';

const STEPS = [
  {
    number: '01',
    title: 'Sourcing',
    subtitle: 'Origin Selection',
    description: 'Direct trade relationships with farms in Ethiopia, Colombia, and Guatemala. We visit every origin, cup every lot, and select only those beans that meet our architectural standards.',
    image: PROCESS_IMAGES[0],
  },
  {
    number: '02',
    title: 'Roasting',
    subtitle: 'Profile Development',
    description: 'Each origin receives a custom roast profile developed through weeks of testing. Temperature curves are plotted like architectural sections — every degree matters.',
    image: PROCESS_IMAGES[1],
  },
  {
    number: '03',
    title: 'Brewing',
    subtitle: 'Extraction Design',
    description: 'Water temperature, grind size, pour rate, contact time — our brewing methodology is a system of precisely calibrated variables, each one a design decision.',
    image: PROCESS_IMAGES[2],
  },
  {
    number: '04',
    title: 'Presentation',
    subtitle: 'Final Composition',
    description: 'The pour, the placement, the final form. Like the last strokes of a sketch, presentation is where intention meets instinct. Every cup is a finished work.',
    image: PROCESS_IMAGES[3],
  },
];

export default function CreativeProcess() {
  return (
    <section id="process" className="process section">
      <div className="container">
        <div className="process__header">
          <span className="section-label">02 — Creative Process</span>
          <h2 className="process__heading">
            From seed to cup,<br />
            a <em>designed journey</em>.
          </h2>
        </div>

        <div className="process__timeline">
          <div className="process__timeline-line" />

          {STEPS.map((step) => (
            <div key={step.number} className="process__step">
              <div className="process__step-image">
                <img src={step.image} alt={step.title} loading="lazy" />
              </div>
              <div className="process__step-content">
                <span className="process__step-number">{step.number}</span>
                <span className="process__step-subtitle">{step.subtitle}</span>
                <h3 className="process__step-title">{step.title}</h3>
                <p className="process__step-description">{step.description}</p>
              </div>
              <div className="process__step-line" />
            </div>
          ))}
        </div>

        {/* Coffee bean journey illustration */}
        <div className="process__bean-journey">
          <svg viewBox="0 0 800 60" fill="none" preserveAspectRatio="none">
            <path
              d="M0 30 Q100 10 200 30 Q300 50 400 30 Q500 10 600 30 Q700 50 800 30"
              stroke="#9C7545"
              strokeWidth="1"
              strokeDasharray="4 4"
              fill="none"
            />
            {[0, 200, 400, 600, 800].map((x, i) => (
              <circle key={i} cx={x} cy={30} r={4} fill="#9C7545" opacity={0.6 + i * 0.1} />
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
