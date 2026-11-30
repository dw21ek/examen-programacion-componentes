import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Rutas relativas para que el build funcione en Cordova y en Netlify
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
