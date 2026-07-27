import { useState } from 'react';
import { contact } from '../data.js';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // This is front-end only. Connect a real backend (e.g. Formspree,
    // EmailJS, or your own API route) here to actually send the message.
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', message: '' });
    }, 2200);
  }

  return (
    <section className="section-pad" id="contact" style={{ background: 'var(--bg-alt)' }}>
      <div className="wrap">
        <div className="contact-panel reveal">
          <div className="contact-left">
            <h2>Let's build something.</h2>
            <p>Open to internships, freelance work, and collaboration on interesting projects. Reach out — I usually reply quickly.</p>
            <ul className="contact-list">
              <li>
                <span className="c-icon">✉</span>
                <div>
                  <span className="c-label">EMAIL</span>
                  <a className="c-value" href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
              </li>
              <li>
                <span className="c-icon"></span>
                <div>
                 
                </div>
              
                <div>
                  <span className="c-label">LINKEDIN</span>
                  <a className="c-value" href={contact.linkedin.url} target="_blank" rel="noopener noreferrer">{contact.linkedin.label}</a>
                </div>
              </li>
             
              <li>
                <span className="c-icon">📍</span>
                <div>
                  <span className="c-label">LOCATION</span>
                  <span className="c-value">{contact.location}</span>
                </div>
              </li>
            </ul>
          </div>

          
        </div>
      </div>
    </section>
  );
}
