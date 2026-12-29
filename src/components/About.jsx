import { about, certifications, education, experience, languages } from '../data/profile.js';
import SectionHead from './SectionHead.jsx';

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="wrap">
        <SectionHead number="02" title={['Track', 'record']} />

        <p className="about__quote" data-reveal>{about.quote}</p>

        <div className="about__grid">
          <div className="col" data-reveal>
            <h3 className="col__title">Experience</h3>
            {experience.map((job) => (
              <div className="entry" key={job.org}>
                <p className="entry__title">{job.role}</p>
                <p className="entry__meta">{job.org} · {job.period}</p>
                <ul className="entry__points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="col" data-reveal>
            <h3 className="col__title">Education</h3>
            {education.map((item) => (
              <div className="entry" key={item.degree}>
                <p className="entry__title">{item.degree}</p>
                <p className="entry__meta">{item.school} · {item.period}</p>
              </div>
            ))}
            <h3 className="col__title col__title--sub">Languages</h3>
            <ul className="langs">
              {languages.map((language) => (
                <li key={language.name}>
                  {language.name} <span>{language.level}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="col" data-reveal>
            <h3 className="col__title">Certifications</h3>
            <ul className="certs">
              {certifications.map((cert) => (
                <li key={cert.name}>
                  <a className="cert" href={cert.href} target="_blank" rel="noopener noreferrer">
                    <span className="cert__name">{cert.name}</span>
                    <span className="cert__issuer">{cert.issuer}</span>
                    <span className="cert__arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
