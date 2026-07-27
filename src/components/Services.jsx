import { services } from '../data.js';

const delayClass = (i) => (i === 1 ? 'reveal-delay-1' : i === 2 ? 'reveal-delay-2' : '');

export default function Services() {
  return (
    <section className="section-pad" id="services">
      <div className="wrap">
        <div className="section-head reveal">
          <div className="tag-label"><span className="dot" />services</div>
          <h2>What I can help with.</h2>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div className={`service-card reveal ${delayClass(i)}`} key={s.title}>
              <div className="service-num">{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
