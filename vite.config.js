import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const stylesDir = fileURLToPath(new URL('./src/styles', import.meta.url)).replace(/\\/g, '/');

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        // Resolves the bare module names used by `additionalData` below.
        loadPaths: [stylesDir],
        // Variables and mixins are available in every SCSS / SCSS Module file.
        additionalData: '@use "variables" as *;\n@use "mixins" as *;\n',
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
