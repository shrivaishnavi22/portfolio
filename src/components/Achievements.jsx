import { achievements } from '../data.js';

const delayClass = (i) => (i % 4 === 1 ? 'reveal-delay-1' : i % 4 === 2 ? 'reveal-delay-2' : i % 4 === 3 ? 'reveal-delay-3' : '');

export default function Achievements() {
  return (
    <section className="section-pad" id="achievements" style={{ background: 'var(--bg-alt)' }}>
      <div className="wrap">
        <div className="section-head reveal">
          <div className="tag-label"><span className="dot" />achievements</div>
          <h2>Milestones so far.</h2>
        </div>
        <div className="ach-grid">
          {achievements.map((a, i) => (
            <div className={`ach-item reveal ${delayClass(i)}`} key={a}>
              <span className="ach-check">✓</span>
              <p>{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
