import { useState } from 'react';
import { useScrollTrigger } from '../../hooks/useScrollTrigger';
import { COFFEE_LAB_METHODS } from '../../utils/constants';
import './CoffeeLab.scss';

export default function CoffeeLab() {
  const sectionRef = useScrollTrigger<HTMLElement>();
  const [activeMethod, setActiveMethod] = useState(0);

  return (
    <section className="coffee-lab" id="lab" ref={sectionRef}>
      <div className="coffee-lab__container">
        <div className="coffee-lab__header reveal">
          <span className="coffee-lab__label">The Laboratory</span>
          <h2 className="coffee-lab__title">
            The Science<br />of Extraction
          </h2>
          <div className="coffee-lab__divider" />
        </div>

        <div className="coffee-lab__layout">
          <div className="coffee-lab__methods">
            {COFFEE_LAB_METHODS.map((method, i) => (
              <button
                key={method.name}
                className={`coffee-lab__method reveal ${activeMethod === i ? 'coffee-lab__method--active' : ''}`}
                onClick={() => setActiveMethod(i)}
              >
                <div className="coffee-lab__method-header">
                  <span className="coffee-lab__method-number">0{i + 1}</span>
                  <h3 className="coffee-lab__method-name">{method.name}</h3>
                </div>
                <p className="coffee-lab__method-description">{method.description}</p>
                <div className="coffee-lab__method-stats">
                  <div className="coffee-lab__stat">
                    <span className="coffee-lab__stat-label">Time</span>
                    <span className="coffee-lab__stat-value">{method.time}</span>
                  </div>
                  <div className="coffee-lab__stat">
                    <span className="coffee-lab__stat-label">Temp</span>
                    <span className="coffee-lab__stat-value">{method.temperature}</span>
                  </div>
                  <div className="coffee-lab__stat">
                    <span className="coffee-lab__stat-label">Ratio</span>
                    <span className="coffee-lab__stat-value">{method.ratio}</span>
                  </div>
                </div>
                <div className="coffee-lab__method-line" />
              </button>
            ))}
          </div>

          <div className="coffee-lab__visual">
            <div className="coffee-lab__extraction">
              <div className="coffee-lab__equipment">
                {activeMethod === 0 && (
                  <div className="coffee-lab__chemex">
                    <div className="coffee-lab__chemex-top" />
                    <div className="coffee-lab__chemex-collar" />
                    <div className="coffee-lab__chemex-bottom" />
                    <div className="coffee-lab__chemex-coffee" />
                    <div className="coffee-lab__chemex-steam coffee-lab__chemex-steam--1" />
                    <div className="coffee-lab__chemex-steam coffee-lab__chemex-steam--2" />
                    <div className="coffee-lab__chemex-steam coffee-lab__chemex-steam--3" />
                  </div>
                )}
                {activeMethod === 1 && (
                  <div className="coffee-lab__v60">
                    <div className="coffee-lab__v60-dripper" />
                    <div className="coffee-lab__v60-server" />
                    <div className="coffee-lab__v60-drip coffee-lab__v60-drip--1" />
                    <div className="coffee-lab__v60-drip coffee-lab__v60-drip--2" />
                    <div className="coffee-lab__v60-drip coffee-lab__v60-drip--3" />
                  </div>
                )}
                {activeMethod === 2 && (
                  <div className="coffee-lab__espresso">
                    <div className="coffee-lab__espresso-portafilter" />
                    <div className="coffee-lab__espresso-stream coffee-lab__espresso-stream--1" />
                    <div className="coffee-lab__espresso-stream coffee-lab__espresso-stream--2" />
                    <div className="coffee-lab__espresso-cup" />
                  </div>
                )}
                {activeMethod === 3 && (
                  <div className="coffee-lab__aeropress">
                    <div className="coffee-lab__aeropress-chamber" />
                    <div className="coffee-lab__aeropress-plunger" />
                    <div className="coffee-lab__aeropress-filter" />
                    <div className="coffee-lab__aeropress-drip" />
                  </div>
                )}
              </div>

              <div className="coffee-lab__timer">
                <div className="coffee-lab__timer-ring">
                  <div className="coffee-lab__timer-progress" />
                </div>
                <span className="coffee-lab__timer-text">{COFFEE_LAB_METHODS[activeMethod].time}</span>
              </div>
            </div>

            <div className="coffee-lab__data">
              <div className="coffee-lab__data-row">
                <span className="coffee-lab__data-label">Temperature</span>
                <span className="coffee-lab__data-value">{COFFEE_LAB_METHODS[activeMethod].temperature}</span>
              </div>
              <div className="coffee-lab__data-row">
                <span className="coffee-lab__data-label">Brew Ratio</span>
                <span className="coffee-lab__data-value">{COFFEE_LAB_METHODS[activeMethod].ratio}</span>
              </div>
              <div className="coffee-lab__data-row">
                <span className="coffee-lab__data-label">Grind Size</span>
                <span className="coffee-lab__data-value">{activeMethod === 2 ? 'Fine' : activeMethod === 3 ? 'Medium-Fine' : 'Medium'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
