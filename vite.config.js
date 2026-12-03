import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' permite publicar en GitHub Pages, Vercel o Netlify sin cambios
export default defineConfig({ base: './', plugins: [react(), tailwindcss()] })
