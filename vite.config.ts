import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { optimizeArt } from './scripts/optimize-art.ts'

// base relative : le jeu marche sur GitHub Pages (/bikeland/) comme en local
export default defineConfig({
  base: './',
  plugins: [optimizeArt(), react()],
})
