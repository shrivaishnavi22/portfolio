import { useEffect, useState } from 'react';
import { navItems, mobileNavItems } from '../data.js';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const sectionIds = mobileNavItems.map((n) => n.href.replace('#', ''));

    function onScroll() {
      setScrolled(window.scrollY > 30);
      let current = '';
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) current = id;
      });
      if (current) setActive(current);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <div className="nav-inner">
        <a href="#home" className="logo">
          <span className="bracket">&lt;</span>SV<span className="bracket">/&gt;</span>
        </a>

        <nav className="nav-links">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={active === item.href.replace('#', '') ? 'nav-link active' : 'nav-link'}
            >
              {item.label}
              {item.ext && <span className="ext">{item.ext}</span>}
            </a>
          ))}
          <a href="#contact" className="nav-cta">contact_me()</a>
        </nav>

        <button className="nav-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen((v) => !v)}>
          ☰
        </button>
      </div>

      <div className={menuOpen ? 'mobile-menu open' : 'mobile-menu'}>
        {mobileNavItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={active === item.href.replace('#', '') ? 'nav-link active' : 'nav-link'}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </div>
    </header>
  );
}
