import { contact } from '../data.js';

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <p>Designed &amp; Developed by Shrivaishnavi A · © {new Date().getFullYear()}</p>
        <div className="footer-social">
          <a href={contact.github.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub">gh</a>
          <a href={contact.linkedin.url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
          <a href={`mailto:${contact.email}`} aria-label="Email">✉</a>
        </div>
      </div>
    </footer>
  );
}
