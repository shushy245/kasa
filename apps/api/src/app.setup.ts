import { Logger } from 'nestjs-pino';
import type { NestExpressApplication } from '@nestjs/platform-express';

// app-wide wiring shared by main.ts and the tests, so both run the same stack.
export const setUpApp = (app: NestExpressApplication): void => {
    app.useLogger(app.get(Logger));
    // don't announce the framework to every caller.
    app.disable('x-powered-by');
};
