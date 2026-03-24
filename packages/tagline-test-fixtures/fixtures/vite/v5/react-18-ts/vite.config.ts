import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { tagline } from '@tagline/react/vite';

export default defineConfig({
  plugins: [
    react(),
    tagline({
      debug: false,
      overlay: true,
    }),
  ],
  build: {
    outDir: 'dist',
    minify: true,
  },
  resolve: {
    preserveSymlinks: true,
  },
});
