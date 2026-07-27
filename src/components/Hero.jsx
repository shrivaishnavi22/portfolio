import { useEffect, useRef, useState } from 'react';
import { profile } from '../data.js';

function TypedRole() {
  const [text, setText] = useState(profile.roles[0]);

  useEffect(() => {
    let roleIdx = 0;
    let charIdx = profile.roles[0].length;
    let deleting = false;
    let timeoutId;

    function tick() {
      const current = profile.roles[roleIdx];
      if (!deleting) {
        charIdx++;
        if (charIdx > current.length) {
          deleting = true;
          timeoutId = setTimeout(tick, 1400);
          return;
        }
      } else {
        charIdx--;
        if (charIdx < 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % profile.roles.length;
          timeoutId = setTimeout(tick, 300);
          return;
        }
      }
      setText(current.slice(0, charIdx));
      timeoutId = setTimeout(tick, deleting ? 35 : 65);
    }

    timeoutId = setTimeout(tick, 1800);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="role-line">
      <span>{text}</span>
      <span className="caret" />
    </div>
  );
}

function Counter({ target, label }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            let cur = 0;
            const step = Math.max(1, Math.ceil(target / 40));
            const iv = setInterval(() => {
              cur += step;
              if (cur >= target) {
                cur = target;
                clearInterval(iv);
              }
              setCount(cur);
            }, 30);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div className="stat" ref={ref}>
      <b>{count}</b>
      <span>{label}</span>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow-mono reveal in">
            <span className="prompt">const</span> greeting = "Hello, I'm"
          </div>
          <h1 className="reveal in">
            {profile.name}
            <br />
            <span className="gradient">building on the web.</span>
          </h1>

          <TypedRole />

          <p className="hero-tagline reveal in">{profile.tagline}</p>

          <div className="btn-row reveal in">
            <a href="#projects" className="btn btn-primary">View Projects →</a>
            <a href={profile.resumeUrl} download className="btn btn-ghost">↓ Download Resume</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>

          <div className="stat-row reveal in">
            {profile.stats.map((s) => (
              <Counter key={s.label} target={s.value} label={s.label} />
            ))}
          </div>
        </div>

        <div className="ide-card reveal in">
          <div className="ide-topbar">
            <span className="ide-dot r" /><span className="ide-dot y" /><span className="ide-dot g" />
            <span className="ide-file">shrivaishnavi.profile.jsx</span>
          </div>
          <div className="ide-body">
            <div className="avatar-ring">
              <div className="avatar-inner">
                {profile.useProfileImage ? (
                  <img src={profile.profileImageSrc} alt={profile.name} />
                ) : (
                  profile.initials
                )}
              </div>
              <div className="avatar-status"><span className="pulse" />Open to opportunities</div>
            </div>
            <div className="ide-name">{profile.name}</div>
            <div className="ide-role">Frontend Developer · Problem Solver</div>
            <div className="badge-cloud">
              {profile.badges.map((b) => (
                <span className="badge" key={b}>{b}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
