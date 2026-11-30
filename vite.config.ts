import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// A aplicação é publicada em um subdiretório do servidor.
// Mantenha este valor em sincronia com o bloco `location` do Nginx
// documentado em DEPLOY_NGINX.md.
const BASE_PATH = '/shizuPortifolio/'

export default defineConfig({
  base: BASE_PATH,
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    target: 'es2020',
  },
})
