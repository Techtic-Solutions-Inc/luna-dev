import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const workspaceRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  publicDir: path.resolve(workspaceRoot, '../public'),
  resolve: {
    alias: {
      '@luna-figma': path.resolve(workspaceRoot, '../src/components/luna-figma'),
      '@luna-lib': path.resolve(workspaceRoot, '../src/lib'),
    },
  },
  server: {
    port: 5173,
    fs: {
      allow: [path.resolve(workspaceRoot, '..')],
    },
  },
});
