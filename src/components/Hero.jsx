import { ArrowRight, Check, Flame, TrendingDown } from 'lucide-react';
import PhoneMockup from './PhoneMockup.jsx';
import PlayBadge from './PlayBadge.jsx';
import { HERO } from '../content.js';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {HERO.eyebrow}
          </p>
          <h1>
            {HERO.titleTop}
            <br />
            <em>{HERO.titleEmphasis}</em>
          </h1>
          <p className="lead">{HERO.lead}</p>

          <div className="hero__actions">
            <PlayBadge />
            <a href="#how" className="link-arrow">
              See how it works <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>

          <ul className="hero__notes">
            {HERO.notes.map((note) => (
              <li key={note}>
                <Check size={16} strokeWidth={3} aria-hidden="true" />
                {note}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual">
          <PhoneMockup />

          <div className="float-card float-card--streak" aria-hidden="true">
            <span className="float-card__icon float-card__icon--amber">
              <Flame size={18} />
            </span>
            <div>
              <strong>12-day streak</strong>
              <small>Studied every day</small>
            </div>
          </div>

          <div className="float-card float-card--screen" aria-hidden="true">
            <span className="float-card__icon">
              <TrendingDown size={18} />
            </span>
            <div>
              <strong>−1h 40m</strong>
              <small>Screen time vs last week</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
