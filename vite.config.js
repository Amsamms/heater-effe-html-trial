import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: './',
  base: '/',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html')
      },
      output: {
        manualChunks: {
          'plotly': ['plotly.js-dist-min'],
          'engine': [
            './src/engine/calculations.js',
            './src/engine/formulas.js'
          ],
          'ai': [
            './src/ai/visual-actions.js',
            './src/ai/chat-interface.js'
          ]
        }
      }
    },
    chunkSizeWarningLimit: 1000
  },
  server: {
    port: 5173,
    open: true
  },
  test: {
    globals: true,
    environment: 'jsdom'
  }
});
