import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { fetchNowPlaying } from './api/_lib/spotify.js'

// Dev-only /api/now-playing so the live widget also works under `npm run dev`.
// Credentials come from .env (gitignored) and never reach the client bundle —
// only VITE_-prefixed vars are exposed to the browser.
const nowPlayingDev = (creds) => ({
  name: 'now-playing-dev',
  configureServer(server) {
    server.middlewares.use('/api/now-playing', async (_req, res) => {
      const data = await fetchNowPlaying(creds)
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(data))
    })
  },
})

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'SPOTIFY_')
  return {
    plugins: [
      react(),
      nowPlayingDev({
        clientId: env.SPOTIFY_CLIENT_ID,
        clientSecret: env.SPOTIFY_CLIENT_SECRET,
        refreshToken: env.SPOTIFY_REFRESH_TOKEN,
      }),
    ],
    server: {
      port: 3000,
    },
  }
})
