import Reveal from './Reveal.jsx';
import { STEPS } from '../content.js';

export default function HowItWorks() {
  return (
    <section className="section section--tinted" id="how" aria-labelledby="how-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="kicker">How it works</p>
          <h2 id="how-title">Three steps to your first distraction-free hour.</h2>
        </Reveal>

        <ol className="steps">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 110} className="step">
                <span className="step__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
