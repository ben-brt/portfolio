import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' → chemins relatifs, fonctionne aussi bien sur
// <user>.github.io que sur <user>.github.io/<nom-du-repo>/
export default defineConfig({
  plugins: [react()],
  base: './',
});
