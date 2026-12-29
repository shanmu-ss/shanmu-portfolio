import { profile } from '../data/profile.js';
import { useActiveSection } from '../hooks/useActiveSection.js';

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];
const SECTION_IDS = ['top', ...LINKS.map((link) => link.id)];

export default function Nav() {
  const active = useActiveSection(SECTION_IDS);

  return (
    <header className="nav">
      <a href="#top" className="nav__brand" aria-label={`${profile.name} — back to top`}>
        <span className="nav__brand-full">{profile.name}</span>
        <span className="nav__brand-short" aria-hidden="true">SP</span>
      </a>
      <nav className="nav__links" aria-label="Sections">
        {LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className="nav__link"
            aria-current={active === link.id ? 'true' : undefined}
          >
            {link.label}
          </a>
        ))}
        <a className="btn btn--sm" href={profile.resume} target="_blank" rel="noopener noreferrer">
          Résumé
        </a>
      </nav>
    </header>
  );
}
