import { Logger } from 'nestjs-pino';
import type { NestExpressApplication } from '@nestjs/platform-express';

import { jsonBodyLimitBytes } from './app.setup.utils.js';

// app-wide wiring shared by main.ts and the tests, so both run the same stack.
export const setUpApp = (app: NestExpressApplication): void => {
    app.useLogger(app.get(Logger));
    app.useBodyParser('json', { limit: jsonBodyLimitBytes });
    // don't announce the framework to every caller.
    app.disable('x-powered-by');
};
