import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this repo at /NEP-MAP/, so built asset URLs need that prefix.
export default defineConfig({
  plugins: [react()],
  base: '/NEP-MAP/',
  server: { port: 5173 },
});
