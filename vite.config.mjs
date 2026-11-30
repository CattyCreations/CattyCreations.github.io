import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const studioRoute = {
  name: 'studio-route',
  apply: 'build',
  async closeBundle() {
    const { copyFile, mkdir } = await import('node:fs/promises')
    await mkdir('dist/studio', { recursive: true })
    await copyFile('dist/index.html', 'dist/studio/index.html')
  },
}

export default defineConfig({
  base: '/',
  plugins: [react(), studioRoute],
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
})
