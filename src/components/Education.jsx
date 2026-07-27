import { education } from '../data.js';

export default function Education() {
  return (
    <section className="section-pad" id="education">
      <div className="wrap">
        <div className="section-head reveal">
          <div className="tag-label"><span className="dot" />education</div>
          <h2>Academic background.</h2>
        </div>
        <div className="edu-card reveal">
          <div className="edu-icon">🎓</div>
          <div>
            <h3>{education.degree}</h3>
            <div className="edu-sub">{education.institution}</div>
            <div className="edu-meta">
              <span><b>STATUS</b>{education.status}</span>
              <span><b>YEAR</b>{education.year}</span>
              <span><b>FOCUS</b>{education.focus}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
