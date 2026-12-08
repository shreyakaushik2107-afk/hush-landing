import Logo from './Logo.jsx';
import { APP } from '../content.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo size={26} />
          <span>{APP.name}</span>
          <small>
            © {year} {APP.name}. Built for focus.
          </small>
        </div>
        <nav className="footer__links" aria-label="Footer">
          <a href={APP.privacyUrl}>Privacy policy</a>
          <a href={APP.termsUrl}>Terms</a>
          <a href={`mailto:${APP.contactEmail}`}>Contact</a>
        </nav>
      </div>
    </footer>
  );
}
