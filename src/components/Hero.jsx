import { useRef } from 'react';
import { heroBadges, profile, stats } from '../data/profile.js';
import { useStageTilt } from '../hooks/useStageTilt.js';
import CountUp from './CountUp.jsx';

export default function Hero() {
  const stageRef = useRef(null);
  useStageTilt(stageRef);

  return (
    <section id="top" className="hero">
      <div className="hero__inner">
        <div className="hero__meta" data-reveal="0">
          <span className="eyebrow status">
            <span className="status__dot" aria-hidden="true" />
            {profile.availability}
          </span>
          <span className="eyebrow">{profile.roles}</span>
        </div>

        <div className="hero__scene">
          {/* One 3D plane that tilts toward the cursor; the floating badges
              hover in front of it and parallax as it moves. */}
          <div className="hero__stage" ref={stageRef}>
            <div className="hero__copy">
              <h1>
                <span className="hero__name" data-reveal="1">
                  {profile.name}
                  <span className="hero__alias" aria-hidden="true">/ {profile.alias}</span>
                </span>
                <span className="hero__title extrude" data-reveal="2">
                  {profile.headline.map((line) => (
                    <span key={line}>{line} </span>
                  ))}
                </span>
              </h1>
              <p className="hero__lede" data-reveal="3">{profile.lede}</p>
              <div className="hero__cta" data-reveal="4">
                <a className="btn btn--solid" href="#work">
                  See the work <span aria-hidden="true">↓</span>
                </a>
                <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub <span aria-hidden="true">↗</span>
                </a>
                <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="hero__visual">
              <div className="hero__portrait" data-reveal="3">
                <img
                  src="/portrait.png"
                  width="493"
                  height="397"
                  alt={`Portrait of ${profile.name}`}
                  fetchPriority="high"
                />
              </div>
              <ul className="hero__floats" aria-hidden="true">
                {heroBadges.map((label, i) => (
                  <li key={label} className={`float float--${i + 1}`}>{label}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <dl className="stats" data-reveal="5">
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <dt className="stat__label">{stat.label}</dt>
              <dd className="stat__num">
                <CountUp value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
