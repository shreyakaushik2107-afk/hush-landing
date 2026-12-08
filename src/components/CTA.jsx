import PlayBadge from './PlayBadge.jsx';
import Reveal from './Reveal.jsx';
import { APP } from '../content.js';

export default function CTA() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="container">
        <Reveal className="cta__card">
          <span className="cta__orbit cta__orbit--one" aria-hidden="true" />
          <span className="cta__orbit cta__orbit--two" aria-hidden="true" />
          <h2 id="cta-title">Your next study session starts now.</h2>
          <p>
            Download {APP.name}, lock your distractions, and get one truly focused hour in today.
          </p>
          <PlayBadge variant="light" />
        </Reveal>
      </div>
    </section>
  );
}
