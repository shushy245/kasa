import { z } from 'zod';
import { InMemorySpanExporter } from '@opentelemetry/sdk-trace';

// where the preload (test-telemetry.ts) leaves its exporter. the preload runs outside vitest's module graph, so a
// plain import would build a second, empty exporter; a global key reaches the one the sdk writes to.
// test-telemetry.ts writes this key out by hand; change both together.
export const testSpanExporterKey = Symbol.for('kasa.testSpanExporter');

export const readTestSpanExporter = (): InMemorySpanExporter => {
    const parsed = z.instanceof(InMemorySpanExporter).safeParse(Reflect.get(globalThis, testSpanExporterKey));
    if (!parsed.success)
        throw new Error('readTestSpanExporter: no span exporter on globalThis — was test-telemetry.ts preloaded?');

    return parsed.data;
};
