import 'reflect-metadata';
import pino from 'pino';
import { toPoolConfig } from '@kasa/db';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';

import { setUpApp } from './app.setup.js';
import { AppModule } from './app.module.js';
import { toApiPort } from './config.utils.js';

// the composition root: the one place that reads the environment and starts the app.
const app = await NestFactory.create<NestExpressApplication>(
    AppModule.register({
        poolConfig: { ...toPoolConfig(process.env), application_name: 'kasa-api' },
        logDestination: pino.destination({ dest: 1, sync: false }),
    }),
    { bufferLogs: true },
);
setUpApp(app);
app.enableShutdownHooks();
await app.listen(toApiPort(process.env));
