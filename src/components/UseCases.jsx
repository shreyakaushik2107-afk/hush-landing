import { USE_CASES } from '../content.js';

export default function UseCases() {
  return (
    <section className="usecases" aria-label="What students use it for">
      <div className="container usecases__inner">
        <span className="usecases__label">Made for</span>
        {USE_CASES.map((item) => (
          <span key={item} className="chip">
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
