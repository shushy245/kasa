import { z } from 'zod';
import { register } from 'node:module';
import { NodeSDK } from '@opentelemetry/sdk-node';
import { BatchLogRecordProcessor } from '@opentelemetry/sdk-logs';
import { PgInstrumentation } from '@opentelemetry/instrumentation-pg';
import { HttpInstrumentation } from '@opentelemetry/instrumentation-http';
import { PinoInstrumentation } from '@opentelemetry/instrumentation-pino';
import { OTLPLogExporter } from '@opentelemetry/exporter-logs-otlp-proto';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-proto';
import { ExpressInstrumentation } from '@opentelemetry/instrumentation-express';

// preloaded before main.ts (`node --import ./dist/telemetry.js dist/main.js`): instrumentations patch http, express,
// pg and pino as they load, and esm modules can only be patched through this loader hook, registered first.
register('@opentelemetry/instrumentation/hook.mjs', import.meta.url);

// the same variable and default as python's flag-demo (adr 0004): the all-in-one grafana box on this laptop.
const telemetryEnvSchema = z.object({ OTEL_EXPORTER_OTLP_ENDPOINT: z.url().default('http://127.0.0.1:4318') });
const { OTEL_EXPORTER_OTLP_ENDPOINT: endpoint } = telemetryEnvSchema.parse(process.env);

const sdk = new NodeSDK({
    serviceName: 'kasa-api',
    traceExporter: new OTLPTraceExporter({ url: `${endpoint}/v1/traces` }),
    // pino's lines reach loki through the otel logs bridge, each tagged with its trace id.
    logRecordProcessors: [
        new BatchLogRecordProcessor({ exporter: new OTLPLogExporter({ url: `${endpoint}/v1/logs` }) }),
    ],
    metricReaders: [],
    instrumentations: [
        new HttpInstrumentation(),
        new ExpressInstrumentation(),
        new PgInstrumentation(),
        new PinoInstrumentation(),
    ],
});
sdk.start();

// main.ts's shutdown calls this last, after the app and pino are done, so their final lines are exported too.
// importing this module again from main.ts returns the same started sdk: esm loads each url once.
export const shutDownTelemetry = (): Promise<void> => sdk.shutdown();
