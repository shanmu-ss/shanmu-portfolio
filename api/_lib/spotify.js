// Shared Spotify logic: refresh-token grant, then currently-playing.
// Used by api/now-playing.js (production) and the Vite dev middleware.
// Files under _lib are not treated as endpoints by Vercel.

const TOKEN_URL = 'https://accounts.spotify.com/api/token';
const NOW_PLAYING_URL = 'https://api.spotify.com/v1/me/player/currently-playing';

export async function fetchNowPlaying({ clientId, clientSecret, refreshToken }) {
  if (!clientId || !clientSecret || !refreshToken) return { isPlaying: false };
  try {
    const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
    const tokenRes = await fetch(TOKEN_URL, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basic}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: refreshToken,
      }),
    });
    const { access_token: accessToken } = await tokenRes.json();
    if (!accessToken) return { isPlaying: false };

    const r = await fetch(NOW_PLAYING_URL, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    // 204 = nothing playing
    if (r.status === 204 || r.status >= 400) return { isPlaying: false };

    const song = await r.json();
    if (!song.item) return { isPlaying: false };

    return {
      isPlaying: song.is_playing,
      title: song.item.name,
      artist: song.item.artists.map((a) => a.name).join(', '),
      album: song.item.album.name,
      albumImageUrl: song.item.album.images?.[0]?.url,
      songUrl: song.item.external_urls?.spotify,
      progressMs: song.progress_ms,
      durationMs: song.item.duration_ms,
    };
  } catch {
    return { isPlaying: false };
  }
}
