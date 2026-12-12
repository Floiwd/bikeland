import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base relative : le jeu marche sur GitHub Pages (/bikeland/) comme en local
export default defineConfig({
  base: './',
  plugins: [react()],
})
