import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mergeConfig } from 'vite';
import { defineConfig } from 'vitest/config';
import viteConfig from './vite.config';

const workspaceRoot = path.dirname(fileURLToPath(import.meta.url));

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      globals: true,
      include: ['src/**/*.test.{ts,tsx}'],
    },
    publicDir: path.resolve(workspaceRoot, '../public'),
    resolve: {
      alias: {
        '@luna-figma': path.resolve(workspaceRoot, '../src/components/luna-figma'),
        '@luna-lib': path.resolve(workspaceRoot, '../src/lib'),
      },
    },
  }),
);
