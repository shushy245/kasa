import swc from 'unplugin-swc';
import { parseEnv } from 'node:util';
import { defineConfig } from 'vitest/config';
import { existsSync, readFileSync } from 'node:fs';

// integration tests talk to the compose postgres, so they read the repo's .env (written per run in ci).
const envFile = new URL('../../.env', import.meta.url);
const env = existsSync(envFile) ? parseEnv(readFileSync(envFile, 'utf8')) : {};

export default defineConfig({
    plugins: [swc.vite({ module: { type: 'es6' } })],
    test: {
        include: ['src/**/*.integration.test.ts'],
        env,
        sequence: { shuffle: true },
        // http and pg spans exist only if the instrumentations load first: see src/testkit/test-telemetry.ts.
        execArgv: ['--import', './src/testkit/test-telemetry.ts'],
        testTimeout: 30_000,
        hookTimeout: 30_000,
    },
});
