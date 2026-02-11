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
          'engine': [
            './src/engine/heater-engine.js',
            './src/engine/formula-specs.js',
            './src/engine/translator.js',
            './src/engine/dependency-resolver.js'
          ],
          'ai': [
            './src/ai/visual-actions.js',
            './src/ai/chat-interface.js',
            './src/ai/chat-renderer.js',
            './src/ai/analysis-engine.js',
            './src/ai/llm-provider.js',
            './src/ai/providers/base-provider.js',
            './src/ai/providers/claude-provider.js',
            './src/ai/tool-definitions.js',
            './src/ai/system-prompt.js',
            './src/ai/scenario-presets.js'
          ]
        }
      }
    },
    chunkSizeWarningLimit: 1000
  },
  server: {
    port: 5173,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      }
    }
  },
  test: {
    globals: true,
    environment: 'jsdom'
  }
});
