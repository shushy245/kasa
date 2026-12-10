import { register } from 'node:module';
import { NodeSDK } from '@opentelemetry/sdk-node';
import { PgInstrumentation } from '@opentelemetry/instrumentation-pg';
import { HttpInstrumentation } from '@opentelemetry/instrumentation-http';
import { ExpressInstrumentation } from '@opentelemetry/instrumentation-express';
import { InMemorySpanExporter, SimpleSpanProcessor } from '@opentelemetry/sdk-trace';

// telemetry.ts's twin for the integration tests, preloaded into each test worker (`execArgv` in
// vitest.integration.config.ts). instrumentations only patch modules loaded after them, and vitest loads node:http
// and pg before any setup file runs, so a setup file would see no http or pg spans at all.
// spans go to memory instead of grafana; the test reads them back through the global key.
register('@opentelemetry/instrumentation/hook.mjs', import.meta.url);

const exporter = new InMemorySpanExporter();
// the same key as testSpanExporterKey in test-telemetry.utils.ts. node runs this file with its types stripped, which
// leaves a relative `.js` import pointing at a file that doesn't exist, so the key is written out here.
Reflect.set(globalThis, Symbol.for('kasa.testSpanExporter'), exporter);

new NodeSDK({
    serviceName: 'kasa-api-test',
    spanProcessors: [new SimpleSpanProcessor({ exporter })],
    metricReaders: [],
    instrumentations: [new HttpInstrumentation(), new ExpressInstrumentation(), new PgInstrumentation()],
}).start();
