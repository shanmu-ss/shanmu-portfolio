import { repoUrl } from '../data/projects.js';
import { SKILLS } from '../data/skills.js';
import { cx } from '../lib/utils.js';

// The three plain-language lines every card ends with.
const FACTS = [
  { label: 'Objective', key: 'objective' },
  { label: 'Approach', key: 'approach' },
  { label: 'Result', key: 'result' },
];

function LockIcon() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x="3" y="7" width="10" height="7" rx="1" />
      <path d="M5.2 7V4.8a2.8 2.8 0 0 1 5.6 0V7" />
    </svg>
  );
}

// state: 'idle' | 'match' | 'dim' — how the card responds to the skill in focus.
export default function ProjectCard({
  project,
  number,
  state,
  isPublic,
  lockedSkillId,
  onPickSkill,
  onHover,
}) {
  return (
    <article
      className={cx('card', state === 'match' && 'is-match', state === 'dim' && 'is-dim')}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') onHover(project);
      }}
      onPointerLeave={() => onHover(null)}
    >
      <div className="card__top">
        <span>{project.kind}</span>
        <span aria-hidden="true">{String(number).padStart(2, '0')}</span>
      </div>

      <p className="card__metric">{project.metric}</p>
      <p className="card__metric-label">{project.metricLabel}</p>

      <h3 className="card__title">{project.title}</h3>

      <dl className="card__facts">
        {FACTS.map((fact) => (
          <div key={fact.key} className={`card__fact card__fact--${fact.key}`}>
            <dt>{fact.label}</dt>
            <dd>{project[fact.key]}</dd>
          </div>
        ))}
      </dl>

      <div className="card__tools">
        <p className="card__tools-label">Tools &amp; services</p>
        {/* --i staggers the hover ripple across the list (see work.css).
            Skills from the catalogue are buttons that drive the spotlight;
            the rest are plain tags. */}
        <ul className="card__tags">
          {project.skills.map((id, i) => (
            <li key={id} style={{ '--i': i }}>
              <button
                type="button"
                className="tag"
                aria-pressed={lockedSkillId === id}
                onClick={() => onPickSkill(id)}
              >
                {SKILLS[id].label}
              </button>
            </li>
          ))}
          {project.tools.map((name, i) => (
            <li key={name} style={{ '--i': project.skills.length + i }}>
              <span className="tag tag--plain">{name}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="card__foot">
        {isPublic ? (
          <a className="card__link" href={repoUrl(project)} target="_blank" rel="noopener noreferrer">
            {project.linkLabel ?? 'View code'} <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <a className="card__link card__link--private" href="#contact">
            <LockIcon /> Private repo · walkthrough on request
          </a>
        )}
      </div>
    </article>
  );
}
