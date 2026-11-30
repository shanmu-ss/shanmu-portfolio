import { useEffect, useState } from 'react';
import { cx } from '../lib/utils.js';

// Endpoint returning the currently-playing track (see api/now-playing.js).
// Point VITE_NOW_PLAYING_URL at a deployed function to use one hosted elsewhere.
const ENDPOINT = import.meta.env.VITE_NOW_PLAYING_URL || '/api/now-playing';
const POLL_MS = 30000;

const formatTime = (ms) => {
  const seconds = Math.floor((ms || 0) / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
};

export default function NowPlaying() {
  // null = loading; { offline: true } = endpoint missing or nothing playing
  const [track, setTrack] = useState(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch(ENDPOINT, { headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        const data = await res.json();
        if (!alive) return;
        if (data && data.title) {
          setTrack(data);
          setProgress(data.progressMs || 0);
        } else {
          setTrack({ offline: true });
        }
      } catch {
        if (alive) setTrack({ offline: true });
      }
    };
    load();
    const poll = setInterval(load, POLL_MS);
    const onVisibility = () => {
      if (!document.hidden) load();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      alive = false;
      clearInterval(poll);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  // Tick the progress bar locally between polls.
  useEffect(() => {
    if (!track?.isPlaying || !track.durationMs) return undefined;
    const timer = setInterval(
      () => setProgress((value) => Math.min(value + 1000, track.durationMs)),
      1000
    );
    return () => clearInterval(timer);
  }, [track]);

  const live = Boolean(track?.isPlaying);
  const offline = !track || Boolean(track.offline);

  return (
    <div className="np" data-reveal>
      {/* Vinyl: spins while music plays; album art is the record label */}
      <div className={cx('vinyl', live && 'is-spinning')}>
        {!offline && track.albumImageUrl ? (
          <img src={track.albumImageUrl} alt={`Album art — ${track.album || track.title}`} />
        ) : (
          <div className="vinyl__label" />
        )}
      </div>

      <div className="np__body">
        <div className="np__status">
          {live ? (
            <>
              <span className="np__dot" aria-hidden="true" />
              <span>Now playing · Spotify</span>
              <span className="np__eq" aria-hidden="true"><span /><span /><span /><span /></span>
            </>
          ) : (
            <span>{offline ? 'Off air · Spotify' : 'Paused · Spotify'}</span>
          )}
        </div>

        {offline ? (
          <p className="np__idle">
            Nothing playing right now — the guitar is probably out of its case instead.
          </p>
        ) : (
          <>
            <p className="np__title">
              {track.songUrl ? (
                <a href={track.songUrl} target="_blank" rel="noopener noreferrer">{track.title}</a>
              ) : (
                track.title
              )}
            </p>
            <p className="np__artist">{track.artist}</p>
            {track.durationMs ? (
              <div className="np__progress">
                <div className="np__bar">
                  <div style={{ width: `${Math.min(100, (progress / track.durationMs) * 100)}%` }} />
                </div>
                <div className="np__times">
                  <span>{formatTime(progress)}</span>
                  <span>{formatTime(track.durationMs)}</span>
                </div>
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
