import { useEffect, useState } from 'react';
import { contact, profile } from '../data/profile.js';
import NowPlaying from './NowPlaying.jsx';
import SectionHead from './SectionHead.jsx';

const LINKS = [
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'GitHub', href: profile.github },
  { label: 'Résumé', href: profile.resume },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      // Clipboard blocked — the mailto link beside the button still works.
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <SectionHead number="03" title={contact.title} />

        <div className="contact__grid">
          <div>
            <p className="contact__pitch" data-reveal>{contact.pitch}</p>
            <div className="contact__email" data-reveal>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <button type="button" className="btn btn--sm" onClick={copyEmail} aria-live="polite">
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
            </div>
            <ul className="contact__links" data-reveal>
              {LINKS.map((link) => (
                <li key={link.label}>
                  <a className="link" href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <aside className="contact__aside">
            <p className="contact__beyond" data-reveal>{contact.beyond}</p>
            <NowPlaying />
          </aside>
        </div>

        <footer className="footer">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{profile.location}</span>
          <a href={profile.source} target="_blank" rel="noopener noreferrer">
            Source <span aria-hidden="true">↗</span>
          </a>
        </footer>
      </div>
    </section>
  );
}
