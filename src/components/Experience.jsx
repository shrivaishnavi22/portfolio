import { experience } from '../data.js';

export default function Experience() {
  return (
    <section className="section-pad" id="experience">
      <div className="wrap">
        <div className="section-head reveal">
          <div className="tag-label"><span className="dot" />experience</div>
          <h2>Where I'm putting in the work.</h2>
        </div>
        <div className="exp-card reveal">
          <span className="exp-mark">{experience.period}</span>
          <div>
            <h3>{experience.title}</h3>
            <p>{experience.description}</p>
            <div className="exp-focus">
              {experience.focus.map((f) => <span key={f}>{f}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
