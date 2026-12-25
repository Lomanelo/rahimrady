import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // root-level reference images can be locked by the OS/editor on Windows
      ignored: ['**/refImage.png', '**/oni.jpg', '**/CVAvatar.png'],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  publicDir: 'public',
  build: {
    assetsDir: 'assets',
    rollupOptions: {
      // two pages: the homepage at / and the scroll film at /film/
      input: {
        home: path.resolve(__dirname, 'index.html'),
        film: path.resolve(__dirname, 'film/index.html'),
      },
      output: {
        manualChunks: {
          'vendor': ['react', 'react-dom'],
        },
      },
    },
  },
});