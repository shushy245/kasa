import 'reflect-metadata';
import pino from 'pino';
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';

import { setUpApp } from './app.setup.js';
import { AppModule } from './app.module.js';
import { makeShutdown } from './shutdown.utils.js';
import { shutDownTelemetry } from './telemetry.js';
import { toApiPoolConfig, toApiPort } from './config.utils.js';

// the composition root: the one place that reads the environment and starts the app.
const logDestination = pino.destination({ dest: 1, sync: false });
const app = await NestFactory.create<NestExpressApplication>(
    AppModule.register({ poolConfig: toApiPoolConfig(process.env), logDestination }),
    { bufferLogs: true },
);
setUpApp(app);

// one handler owns the stop order (shutdown.utils.ts), instead of nest's shutdown hooks racing telemetry's own.
const logger = new Logger('Shutdown');
const shutDown = makeShutdown({
    closeApp: () => app.close(),
    flushLogs: () => {
        logDestination.flushSync();
    },
    shutDownTelemetry,
    exit: (code) => process.exit(code),
    log: (message) => {
        logger.log(message);
    },
});
process.once('SIGTERM', (signal) => void shutDown(signal));
process.once('SIGINT', (signal) => void shutDown(signal));
await app.listen(toApiPort(process.env));
