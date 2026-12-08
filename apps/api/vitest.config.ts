import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

// vitest's default transform (esbuild) drops decorator metadata, so nest's injection breaks; swc keeps it.
export default defineConfig({
    plugins: [swc.vite({ module: { type: 'es6' } })],
    test: {
        include: ['src/**/*.test.ts'],
        exclude: ['src/**/*.integration.test.ts'],
        sequence: { shuffle: true },
        clearMocks: true,
    },
});
