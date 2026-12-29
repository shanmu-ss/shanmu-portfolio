// One-time helper: obtain the long-lived Spotify refresh token the
// now-playing widget needs. Run `node scripts/get-refresh-token.js`,
// open the printed URL, approve — the token is printed here, never stored.
//
// Prerequisites:
//   1. App created at https://developer.spotify.com/dashboard
//   2. Redirect URI http://127.0.0.1:8888/callback added in the app settings
//   3. .env in the repo root with:
//        SPOTIFY_CLIENT_ID=...        (from the dashboard)
//        SPOTIFY_CLIENT_SECRET=...    (32-char hex, "View client secret")

import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';

const PORT = 8888;
const REDIRECT_URI = `http://127.0.0.1:${PORT}/callback`;
const SCOPE = 'user-read-currently-playing';

const env = Object.fromEntries(
  readFileSync(new URL('../.env', import.meta.url), 'utf8')
    .split('\n')
    .map((l) => l.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/))
    .filter(Boolean)
    .map((m) => [m[1], m[2].replace(/^["']|["']$/g, '')])
);

const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret } = env;
if (!id || !secret) {
  console.error('Missing SPOTIFY_CLIENT_ID or SPOTIFY_CLIENT_SECRET in .env');
  process.exit(1);
}
if (!/^[0-9a-f]{32}$/.test(secret)) {
  console.error(
    'SPOTIFY_CLIENT_SECRET does not look like a client secret (expected 32 hex chars).\n' +
    'Copy it from the app page via "View client secret" — not the BQ... access token.'
  );
  process.exit(1);
}

const authUrl =
  'https://accounts.spotify.com/authorize?' +
  new URLSearchParams({
    response_type: 'code',
    client_id: id,
    scope: SCOPE,
    redirect_uri: REDIRECT_URI,
  });

createServer(async (req, res) => {
  const url = new URL(req.url, REDIRECT_URI);
  if (url.pathname !== '/callback') return res.end();
  const code = url.searchParams.get('code');
  if (!code) {
    res.end('No code in callback — authorization was denied.');
    process.exit(1);
  }
  const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: REDIRECT_URI,
    }),
  });
  const tok = await tokenRes.json();
  res.end('Done — refresh token printed in the terminal. You can close this tab.');
  if (tok.refresh_token) {
    console.log('\nSPOTIFY_REFRESH_TOKEN:\n');
    console.log(tok.refresh_token);
    console.log(
      '\nSet SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET and SPOTIFY_REFRESH_TOKEN\n' +
      'in your hosting dashboard (Vercel/Netlify) — do not commit them.'
    );
  } else {
    console.error('\nToken exchange failed:', JSON.stringify(tok));
  }
  process.exit(tok.refresh_token ? 0 : 1);
}).listen(PORT, () => {
  console.log('1. Open this URL in your browser and approve access:\n');
  console.log(authUrl.toString());
  console.log('\n2. Waiting for Spotify to redirect back on port ' + PORT + ' ...');
});
