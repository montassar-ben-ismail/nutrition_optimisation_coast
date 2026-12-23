import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En développement local, Vite relaie les appels `/api/*` vers FastAPI sur le
// port 8000. En production (Vercel Services), les rewrites de `vercel.json`
// routent `/api/*` vers le service backend FastAPI.
const proxy = { '/api': process.env.VITE_API_PROXY_TARGET || 'http://127.0.0.1:8000' }

export default defineConfig({
  plugins: [react()],
  server: { host: true, proxy },
  preview: { host: true, proxy },
})
