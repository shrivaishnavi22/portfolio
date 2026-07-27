import { projects } from '../data.js';

const delayClass = (i) => (i === 0 ? '' : `reveal-delay-${Math.min(i, 4)}`);

export default function Projects() {
  return (
    <section className="section-pad" id="projects" style={{ background: 'var(--bg-alt)' }}>
      <div className="wrap">
        <div className="section-head reveal">
          <div className="tag-label"><span className="dot" />projects.jsx</div>
          <h2>Selected work.</h2>
          <p>A few things I've built while learning by doing. Replace the links in <code>src/data.js</code> with your real GitHub repos and demos.</p>
        </div>

        <div className="projects-grid">
          {projects.map((proj, i) => (
            <div className={`project-card reveal ${delayClass(i)}`} key={proj.title}>
              <div className="project-thumb"><span className="code-glyph">{proj.glyph}</span></div>
              <div className="project-body">
                <span className="p-tag">{proj.tag}</span>
                <h3>{proj.title}</h3>
                <p>{proj.description}</p>
                <div className="project-stack">
                  {proj.stack.map((s) => <span key={s}>{s}</span>)}
                </div>
                <div className="project-links">
                  
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
