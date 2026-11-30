import { loadEnv } from 'vite'
import { defineConfig } from 'vitest/config'
// Multiplayer discovery: multiplayer/config.json → same-origin multiplayer/bootstrap.json.
import { multiplayerDescriptor } from './scripts/multiplayer-descriptor.mjs'

// Relative base keeps production output portable; the Session owns preview HOST/PORT.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', ['HOST', 'PORT', 'API_PORT'])
  const port = Number(env.PORT ?? 3000)
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PORT')
  // Development only: the login API (server/index.mjs) listens on API_PORT; the published site
  // routes /api/* to the same server through the platform gateway instead.
  const apiPort = Number(env.API_PORT ?? 3001)
  return {
    base: './',
    plugins: [multiplayerDescriptor()],
    server: {
      host: env.HOST ?? '127.0.0.1', port, strictPort: true,
      allowedHosts: ['.manuspre.computer', '.manus.computer', '.manus-asia.computer', '.manuscomputer.ai', '.manusvm.computer', 'localhost', '127.0.0.1'],
      proxy: { '/api': { target: `http://127.0.0.1:${apiPort}`, changeOrigin: false, xfwd: true } },
    },
    build: { target: 'es2022', assetsInlineLimit: 0, chunkSizeWarningLimit: 4600, sourcemap: false },
    test: { environment: 'node', include: ['tests/**/*.test.{ts,mjs}'] },
  }
})
