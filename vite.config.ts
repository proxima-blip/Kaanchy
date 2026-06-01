import { defineConfig } from 'vite';

// Vite config for the Kanchay web build.
// `base: './'` makes asset paths relative so the Capacitor Android
// webview can load them from the local file system.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
    target: 'es2020',
  },
  server: {
    host: true,
    port: 5173,
  },
});
