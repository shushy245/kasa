import 'reflect-metadata';
import pino from 'pino';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';

import { setUpApp } from './app.setup.js';
import { AppModule } from './app.module.js';
import { toApiPoolConfig, toApiPort } from './config.utils.js';

// the composition root: the one place that reads the environment and starts the app.
const app = await NestFactory.create<NestExpressApplication>(
    AppModule.register({
        poolConfig: toApiPoolConfig(process.env),
        logDestination: pino.destination({ dest: 1, sync: false }),
    }),
    { bufferLogs: true },
);
setUpApp(app);
app.enableShutdownHooks();
await app.listen(toApiPort(process.env));
