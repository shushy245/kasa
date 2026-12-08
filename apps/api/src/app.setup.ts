import { Logger } from 'nestjs-pino';
import type { INestApplication } from '@nestjs/common';

// app-wide wiring shared by main.ts and the tests, so both run the same stack.
export const setUpApp = (app: INestApplication): void => {
    app.useLogger(app.get(Logger));
};
