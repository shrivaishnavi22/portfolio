import { about } from '../data.js';

export default function About() {
  return (
    <section className="section-pad" id="about">
      <div className="wrap">
        <div className="section-head reveal">
          <div className="tag-label"><span className="dot" />about</div>
          <h2>Who I am, in short.</h2>
          <p>The story so far — curiosity, consistent building, and a plan for where it's headed.</p>
        </div>

        <div className="about-grid">
          <div className="about-text reveal">
            {about.paragraphs.map((p, i) => (
              <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </div>

          <div className="about-panel reveal reveal-delay-1">
            <span className="ide-file">// current-goals.json</span>
            <ul className="vision-list">
              {about.goals.map((g) => (
                <li key={g}><span className="icon">→</span>{g}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
