import Reveal from './Reveal.jsx';
import { APP, FEATURES } from '../content.js';

export default function Features() {
  return (
    <section className="section" id="features" aria-labelledby="features-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="kicker">Features</p>
          <h2 id="features-title">Everything you need to stay off your phone and on your notes.</h2>
          <p>
            {APP.name} doesn’t just nag you about screen time. It removes the temptation, then
            helps you build the habit.
          </p>
        </Reveal>

        <div className="features__grid">
          {FEATURES.map(({ icon: Icon, title, body, tone }, i) => (
            <Reveal key={title} delay={(i % 3) * 90}>
              <article className="feature">
                <span className={`feature__icon ${tone === 'amber' ? 'feature__icon--amber' : ''}`}>
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
