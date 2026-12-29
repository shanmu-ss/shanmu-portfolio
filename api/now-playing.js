// GET /api/now-playing — Vercel/Netlify-style serverless function.
// Env vars required (set in the hosting dashboard, never in git):
//   SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN
// The refresh token needs the user-read-currently-playing scope.

import { fetchNowPlaying } from './_lib/spotify.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=20, stale-while-revalidate=10');

  const data = await fetchNowPlaying({
    clientId: process.env.SPOTIFY_CLIENT_ID,
    clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
    refreshToken: process.env.SPOTIFY_REFRESH_TOKEN,
  });
  return res.status(200).json(data);
}
