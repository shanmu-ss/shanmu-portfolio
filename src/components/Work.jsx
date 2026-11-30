import { useState } from 'react';
import { profile } from '../data/profile.js';
import {
  FEATURED_COUNT,
  PROJECTS,
  PROJECT_COUNT_BY_SKILL,
  usesSkill,
} from '../data/projects.js';
import { SKILLS, SKILL_COUNT, SKILL_GROUPS } from '../data/skills.js';
import { usePublicRepos } from '../hooks/usePublicRepos.js';
import { cx } from '../lib/utils.js';
import ProjectCard from './ProjectCard.jsx';
import SectionHead from './SectionHead.jsx';

const EXTRA_COUNT = PROJECTS.length - FEATURED_COUNT;
const OWN_REPO_PREFIX = `${profile.githubUser.toLowerCase()}/`;

// The evidence behind a skill, strongest first.
function exposureOf(skill) {
  const count = PROJECT_COUNT_BY_SKILL[skill.id];
  const facts = [];
  if (skill.work) facts.push('Used on live systems at Tech Mahindra');
  if (skill.cert) facts.push(skill.cert);
  if (skill.everywhere) facts.push('In every project here');
  else if (count) facts.push(`${count} ${count === 1 ? 'project' : 'projects'} below`);
  if (facts.length === 0) facts.push('Part of my everyday toolkit');
  return facts;
}

// Skills and projects share one piece of state: the skill in focus.
// Hovering a badge previews it, clicking locks it, and the grid spotlights
// every project that uses it. Hovering a project lights its skills back up.
export default function Work() {
  const [lockedId, setLockedId] = useState(null);
  const [peekId, setPeekId] = useState(null);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const liveRepos = usePublicRepos(profile.githubUser);

  const active = SKILLS[peekId ?? lockedId] ?? null;
  const hasMatches = active !== null && PROJECT_COUNT_BY_SKILL[active.id] > 0;
  const showAll = expanded || lockedId !== null;

  const toggleSkill = (id) => setLockedId((current) => (current === id ? null : id));

  // GitHub's live answer wins for my own repos; team repos use the static flag.
  const isPublic = (project) => {
    const repo = project.repo.toLowerCase();
    return liveRepos && repo.startsWith(OWN_REPO_PREFIX) ? liveRepos.has(repo) : project.public;
  };

  const cardState = (project) => {
    if (!hasMatches) return 'idle';
    return usesSkill(project, active) ? 'match' : 'dim';
  };

  return (
    <section id="work" className="section work">
      <div className="wrap">
        <SectionHead
          number="01"
          title={['Selected', 'work']}
          note="Each tool below is linked to the projects where I used it. Pick one to see."
        />

        <div className="rail" data-reveal>
          {SKILL_GROUPS.map((group) => (
            <div className="rail__group" key={group.id} role="group" aria-label={group.label}>
              <span className="rail__label" aria-hidden="true">{group.label}</span>
              <div className="rail__badges">
                {group.skills.map((skill) => {
                  const count = PROJECT_COUNT_BY_SKILL[skill.id];
                  const lit = hoveredProject !== null && usesSkill(hoveredProject, skill);
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      className={cx(
                        'badge',
                        peekId === skill.id && 'is-peek',
                        lit && 'is-lit',
                        hoveredProject !== null && !lit && 'is-quiet'
                      )}
                      aria-pressed={lockedId === skill.id}
                      onClick={() => toggleSkill(skill.id)}
                      onPointerEnter={(event) => {
                        if (event.pointerType === 'mouse') setPeekId(skill.id);
                      }}
                      onPointerLeave={() => setPeekId(null)}
                    >
                      {skill.work && <span className="badge__pro" aria-hidden="true" />}
                      {skill.label}
                      {count > 0 && (
                        <span className="badge__count" aria-hidden="true">{count}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="readout" role="status" data-reveal>
          {active ? (
            <>
              <strong className="readout__skill">{active.label}</strong>
              <ul className="readout__facts">
                {exposureOf(active).map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              {!hasMatches && (
                <a className="readout__action" href="#about">
                  See track record <span aria-hidden="true">↓</span>
                </a>
              )}
              {lockedId !== null && (
                <button type="button" className="readout__action" onClick={() => setLockedId(null)}>
                  Clear <span aria-hidden="true">✕</span>
                </button>
              )}
            </>
          ) : (
            <>
              <span>
                {SKILL_COUNT} tools · {PROJECTS.length} projects. Hover or tap a tool to see where I’ve used it.
              </span>
              <span className="readout__legend">
                <span className="badge__pro" aria-hidden="true" /> used at work
                <span className="badge__count readout__count" aria-hidden="true">2</span> projects here
              </span>
            </>
          )}
        </div>

        <ul className="projects">
          {PROJECTS.map((project, i) => {
            // Featured cards scroll-reveal; the rest animate in when shown.
            const extra = i >= FEATURED_COUNT;
            return (
              <li
                key={project.id}
                className={extra ? 'is-extra' : undefined}
                data-reveal={extra ? undefined : ''}
                hidden={extra && !showAll}
              >
                <ProjectCard
                  project={project}
                  number={i + 1}
                  state={cardState(project)}
                  isPublic={isPublic(project)}
                  lockedSkillId={lockedId}
                  onPickSkill={toggleSkill}
                  onHover={setHoveredProject}
                />
              </li>
            );
          })}
        </ul>

        <div className="work__more" data-reveal>
          {lockedId === null && EXTRA_COUNT > 0 ? (
            <button
              type="button"
              className="btn"
              aria-expanded={expanded}
              onClick={() => setExpanded((value) => !value)}
            >
              {expanded ? 'Show fewer' : `Show ${EXTRA_COUNT} more projects`}
              <span aria-hidden="true">{expanded ? '−' : '+'}</span>
            </button>
          ) : (
            <span />
          )}
          <a className="link" href={profile.github} target="_blank" rel="noopener noreferrer">
            All repositories on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
