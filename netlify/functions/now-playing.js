// GET /api/now-playing — the Netlify Function behind the live Spotify card.
// Netlify only deploys functions from netlify/functions, not from api/.
// Set these in Netlify (Project configuration → Environment variables), never in git:
//   SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN
// The refresh token needs the user-read-currently-playing scope.

import { fetchNowPlaying } from '../../api/_lib/spotify.js';

export default async function nowPlaying() {
  const data = await fetchNowPlaying({
    clientId: process.env.SPOTIFY_CLIENT_ID,
    clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
    refreshToken: process.env.SPOTIFY_REFRESH_TOKEN,
  });

  return Response.json(data, {
    headers: {
      'Cache-Control': 'public, max-age=0, must-revalidate',
      // Let Netlify's CDN share one answer between visitors for a few seconds.
      'Netlify-CDN-Cache-Control': 'public, s-maxage=20, stale-while-revalidate=10',
    },
  });
}

export const config = { path: '/api/now-playing' };
