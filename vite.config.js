/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'remove-script-module-type',
      transformIndexHtml(html) {
        return html.replace(
          /<script type="module" crossorigin src=/g,
          '<script defer src='
        );
      }
    },
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: null,
      includeAssets: ['logo.png', 'favicon-16.png', 'favicon-32.png', 'apple-touch-icon.png', 'logo-192.png', 'logo-512.png'],
      manifest: {
        name: 'Musasa Hills',
        short_name: 'Musasa',
        description: 'Musasa Hills Lodge operations and guest experience app.',
        start_url: './index.html',
        scope: './',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#FFFFFF',
        theme_color: '#2A5D3A',
        lang: 'en',
        icons: [
          { src: './logo-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
          { src: './logo-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
          { src: './favicon-32.png', sizes: '32x32', type: 'image/png' },
          { src: './apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,ico,json}'],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024
      }
    })
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    include: ['src/**/*.{test,spec}.{js,jsx}']
  },
  build: {
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true
      }
    },
    sourcemap: false,
    minify: 'esbuild'
  },
  server: {
    port: 5173,
    host: true
  }
});
