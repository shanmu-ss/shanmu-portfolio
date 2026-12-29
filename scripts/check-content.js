// Sanity-check the site's content before deploying:  npm run check
//
//   1. every skill a project references exists in the skill catalogue
//   2. every outbound link resolves for an anonymous visitor
//   3. each project's `public` flag matches the repo's real visibility
//
// Exits non-zero when something a visitor would hit is broken.

import { certifications, profile } from '../src/data/profile.js';
import { PROJECTS, repoUrl } from '../src/data/projects.js';
import { SKILLS } from '../src/data/skills.js';

// Sites that refuse scripted requests; a browser still gets through.
const BOT_BLOCKED = new Set([403, 429, 999]);

async function statusOf(url) {
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      headers: { 'user-agent': 'Mozilla/5.0 (portfolio link check)' },
      signal: AbortSignal.timeout(20000),
    });
    return res.status;
  } catch (error) {
    return error.cause?.code ?? error.name;
  }
}

const problems = [];
const notes = [];

// 1. Skill ids
for (const project of PROJECTS) {
  for (const id of project.skills) {
    if (!SKILLS[id]) problems.push(`${project.title}: unknown skill id "${id}"`);
  }
}

// 2. Outbound links
const links = [
  ['GitHub profile', profile.github],
  ['LinkedIn', profile.linkedin],
  ['Résumé', profile.resume],
  ['Site source', profile.source],
  ...certifications.map((cert) => [`Cert: ${cert.name}`, cert.href]),
];
const linkResults = await Promise.all(
  links.map(async ([label, url]) => ({ label, url, status: await statusOf(url) }))
);
for (const { label, url, status } of linkResults) {
  if (status === 200) console.log(`  ok   ${label}`);
  else if (BOT_BLOCKED.has(status)) notes.push(`${label}: blocks scripts (${status}), open it by hand — ${url}`);
  else problems.push(`${label}: ${status} — ${url}`);
}

// 3. Repo visibility
const repoResults = await Promise.all(
  PROJECTS.map(async (project) => ({ project, status: await statusOf(repoUrl(project)) }))
);
for (const { project, status } of repoResults) {
  const reachable = status === 200;
  if (project.public && !reachable) {
    problems.push(`${project.title}: marked public but ${repoUrl(project)} returned ${status}`);
  } else if (!project.public && reachable) {
    notes.push(`${project.title}: repo is public now — set public: true in src/data/projects.js`);
  } else {
    console.log(`  ok   ${project.title} (${project.public ? 'public' : 'private'})`);
  }
}

if (notes.length) console.log(`\nNotes:\n${notes.map((note) => `  - ${note}`).join('\n')}`);
if (problems.length) {
  console.error(`\nProblems:\n${problems.map((problem) => `  ✗ ${problem}`).join('\n')}`);
  process.exit(1);
}
console.log('\nAll content checks passed.');
