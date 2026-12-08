import { ChevronDown } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { APP, FAQS } from '../content.js';

export default function FAQ() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <Reveal className="section-head faq__head">
          <p className="kicker">FAQ</p>
          <h2 id="faq-title">Questions, answered.</h2>
          <p>
            Something else on your mind?{' '}
            <a className="text-link" href={`mailto:${APP.contactEmail}`}>
              Email us
            </a>
            .
          </p>
        </Reveal>

        <Reveal className="faq__list">
          {FAQS.map(({ q, a }, i) => (
            <details key={q} className="faq__item" open={i === 0}>
              <summary>
                <span>{q}</span>
                <span className="faq__chev" aria-hidden="true">
                  <ChevronDown size={18} />
                </span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
