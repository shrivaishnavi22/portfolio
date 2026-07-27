import { skillGroups, softSkills } from '../data.js';

const delayClass = (i) => (i % 3 === 1 ? 'reveal-delay-1' : i % 3 === 2 ? 'reveal-delay-2' : '');

export default function Skills() {
  return (
    <section className="section-pad" id="skills" style={{ background: 'var(--bg-alt)' }}>
      <div className="wrap">
        <div className="section-head reveal">
          <div className="tag-label"><span className="dot" />skills.js</div>
          <h2>Technical toolkit.</h2>
          <p>What I build with today, and what's actively in progress.</p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <div className={`skill-card reveal ${delayClass(i)}`} key={group.title}>
              <div className="icon-box">{group.icon}</div>
              <h3>{group.title}</h3>
              <div className="skill-tags">
                {group.tags.map((t) => <span key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>

        <div className="soft-skills reveal">
          {softSkills.map((s) => <span key={s}>{s}</span>)}
        </div>
      </div>
    </section>
  );
}
