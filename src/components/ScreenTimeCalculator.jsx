import { useState } from 'react';
import Reveal from './Reveal.jsx';

const MIN = 1;
const MAX = 10;
const WAKING_HOURS = 16;

function formatHours(h) {
  const whole = Math.floor(h);
  return h % 1 ? `${whole}h 30m` : `${whole}h`;
}

export default function ScreenTimeCalculator() {
  const [hours, setHours] = useState(4);

  const yearly = Math.round(hours * 365);
  const wakingDays = Math.round(yearly / WAKING_HOURS);
  const studySessions = Math.round(yearly / 2 / 2);
  const pct = ((hours - MIN) / (MAX - MIN)) * 100;

  return (
    <section className="section calc-section" aria-labelledby="calc-title">
      <div className="container">
        <Reveal className="calc">
          <div className="calc__copy">
            <p className="kicker kicker--light">The real cost</p>
            <h2 id="calc-title">Where do your hours go?</h2>
            <p>
              Drag the slider to your daily screen time. Not sure? Check{' '}
              <strong>Settings → Digital Wellbeing</strong> on your phone.
            </p>

            <div className="calc__control">
              <label htmlFor="hours" className="calc__label">
                On my phone each day
                <output htmlFor="hours" className="calc__value">
                  {formatHours(hours)}
                </output>
              </label>
              <input
                id="hours"
                className="range"
                type="range"
                min={MIN}
                max={MAX}
                step={0.5}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                style={{ '--pct': `${pct}%` }}
              />
              <div className="calc__scale" aria-hidden="true">
                <span>{MIN}h</span>
                <span>{MAX}h</span>
              </div>
            </div>
          </div>

          <div className="calc__stats" aria-live="polite">
            <div className="stat">
              <span className="stat__num">{yearly.toLocaleString()}</span>
              <span className="stat__label">hours on your phone every year</span>
            </div>
            <div className="stat">
              <span className="stat__num">{wakingDays}</span>
              <span className="stat__label">full waking days, gone</span>
            </div>
            <div className="stat stat--highlight">
              <span className="stat__num">{studySessions.toLocaleString()}</span>
              <span className="stat__label">two-hour study sessions if you won back just half</span>
            </div>
            <p className="calc__note">Based on {WAKING_HOURS} waking hours a day.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
