import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module.js';

// the composition root: the one place that reads config and starts the app.
const port = Number(process.env['API_PORT'] ?? '3000');
const app = await NestFactory.create(AppModule);
await app.listen(port);
