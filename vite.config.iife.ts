import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const BASE_PATH = '/portifolio/'

export default defineConfig({
  base: BASE_PATH,
  plugins: [react()],
  build: {
    outDir: 'dist-iife',
    sourcemap: false,
    target: 'es2020',
    rolldownOptions: {
      output: {
        format: 'iife',
      },
    },
  },
})
