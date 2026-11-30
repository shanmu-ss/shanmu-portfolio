import { useEffect, useState } from 'react';

const cacheKey = (owner) => `public-repos:${owner}`;

function readCache(owner) {
  try {
    const cached = sessionStorage.getItem(cacheKey(owner));
    return cached ? new Set(JSON.parse(cached)) : null;
  } catch {
    return null;
  }
}

// Which of `owner`'s repos are public right now?
//
// Returns a Set of lower-cased "owner/name" strings, or null until GitHub
// answers (and forever, if it doesn't — callers fall back to static flags).
// One unauthenticated request per browser session, so the 60/hour API limit
// is never a concern.
export function usePublicRepos(owner) {
  const [repos, setRepos] = useState(() => readCache(owner));

  useEffect(() => {
    if (repos) return undefined;
    let alive = true;

    fetch(`https://api.github.com/users/${owner}/repos?per_page=100&type=owner`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((list) => {
        const names = list.map((repo) => repo.full_name.toLowerCase());
        try {
          sessionStorage.setItem(cacheKey(owner), JSON.stringify(names));
        } catch {
          // storage unavailable (private window) — the in-memory copy is enough
        }
        if (alive) setRepos(new Set(names));
      })
      .catch(() => {
        // offline or rate-limited: keep the static flags
      });

    return () => {
      alive = false;
    };
  }, [owner, repos]);

  return repos;
}
