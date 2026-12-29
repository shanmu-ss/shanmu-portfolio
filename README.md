# shanmu-portfolio

Personal site of Shanmuga Perumal — MLOps & AI engineer. A single-page React + Vite
app in a classic ink-on-beige editorial style: a hero, an interactive
skills-and-projects section, a track record, and a contact band.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production bundle in dist/
npm run lint
npm run check      # verify links, repo visibility and skill ids (needs network)
```

## Editing content

All copy lives in `src/data/` — components only lay it out.

| File          | What it holds                                                              |
| ------------- | -------------------------------------------------------------------------- |
| `profile.js`  | Name, headline, contact links, hero stats, experience, education, certs    |
| `skills.js`   | The skill catalogue, grouped, with `work` / `cert` evidence per skill      |
| `projects.js` | Project cards: metric, objective / approach / result, tools, GitHub repo    |

Copy is written for a non-specialist reader. Each project card ends with three plain
sentences — `objective`, `approach`, `result` — followed by its tools and services.

### How skills and projects connect

Each project lists skill ids (`skills: ['terraform', 'kafka']`). From that the site
derives everything else: the count on each badge, the interactive tags on each card,
and the spotlight — hover or click a badge and every project using it lights up while
the rest dim. The readout under the badges explains the evidence for the skill in
focus (used at work, certification, number of projects).

A project's `tools` array holds anything else it used that isn't in the catalogue
(for example `'Streamlit'`). Those show as plain dashed tags after the skills.

To add a skill, add it to a group in `skills.js`. To credit it to a project, add its
id to that project's `skills` array. `npm run check` fails on an unknown id.

### Repo links and private repos

A project whose repo is public gets a "View code" link; a private one shows
"Private repo · walkthrough on request" instead of a dead link.

- `public: true | false` in `projects.js` is the state at build time.
- For repos under my own account the site re-checks against the GitHub API at
  runtime (`hooks/usePublicRepos.js`), so making a repo public lights its link up
  without a redeploy.
- `npm run check` reports any flag that has drifted from reality.

The first `FEATURED_COUNT` projects (6) show by default; the rest sit behind
"Show more" and appear automatically when a skill is locked.

## Structure

```
src/
  data/         content (see above)
  components/   Nav, Hero, Work (+ ProjectCard), About, Contact (+ NowPlaying)
  hooks/        useReveal · useActiveSection · useStageTilt · usePublicRepos
  styles/       tokens.css (design tokens) → base.css → one file per section
  lib/          small helpers
api/            now-playing logic (Spotify) and its Vercel endpoint
netlify/        the same endpoint as a Netlify Function
scripts/        check-content.js · get-refresh-token.js
public/         portrait.png · favicon.svg
```

Design tokens (colours, fonts, spacing) are CSS custom properties in
`src/styles/tokens.css`. The contact band inverts the palette by redefining those
tokens, so every component inside it follows along.

Motion respects `prefers-reduced-motion`, and the cursor-tilt on the hero is skipped
on touch devices.

## Deploying

The site is hosted on Netlify, which builds every push and every pull request.
`netlify.toml` holds the build command, the publish folder (`dist`) and the Node
version; `.nvmrc` pins the same Node version for local use. The toolchain needs
Node 20.19+ or 22.12+.

## Spotify "now playing" card

The contact band shows a live now-playing vinyl card. It polls `/api/now-playing`
every 30 s and falls back to an "Off air" state when the endpoint is missing or
nothing is playing, so the site works without any of this set up.

To make it live:

1. Create an app at <https://developer.spotify.com/dashboard> and add the redirect
   URI `http://127.0.0.1:8888/callback`.
2. Put `SPOTIFY_CLIENT_ID` and `SPOTIFY_CLIENT_SECRET` in a `.env` file at the repo
   root (gitignored), then run `node scripts/get-refresh-token.js` and approve
   access. It prints a refresh token with the `user-read-currently-playing` scope.
3. Add `SPOTIFY_REFRESH_TOKEN` to `.env` for local development — the Vite dev
   server serves `/api/now-playing` itself (see `vite.config.js`).
4. In production, Netlify deploys `netlify/functions/now-playing.js` at
   `/api/now-playing` (`api/now-playing.js` is the Vercel equivalent). Add the three
   variables in Netlify under Project configuration → Environment variables, then
   redeploy. Never commit them.
5. If the function is hosted somewhere other than the site, set
   `VITE_NOW_PLAYING_URL` to its full URL in the site's build environment.
