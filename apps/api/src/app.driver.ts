import { expect } from 'vitest';
import request from 'supertest';
import { Test } from '@nestjs/testing';
import type { Response } from 'supertest';
import type { INestApplication } from '@nestjs/common';

import { AppModule } from './app.module.js';

type AppDriverState = { app: INestApplication | undefined; response: Response | undefined };

export type AppDriver = {
    given: { appStarted: () => Promise<void> };
    get: { path: (path: string) => Promise<void> };
    assert: { status: (expected: number) => void; body: (expected: unknown) => void };
    stop: () => Promise<void>;
};

// the test's view of the api: boots the real module tree and talks to it over http.
export const makeAppDriver = (): AppDriver => {
    const state: AppDriverState = { app: undefined, response: undefined };

    const requireApp = (): INestApplication => {
        if (state.app === undefined) throw new Error('appDriver: no app — call given.appStarted() first');

        return state.app;
    };

    const requireResponse = (): Response => {
        if (state.response === undefined) throw new Error('appDriver: no response — send a request first');

        return state.response;
    };

    return {
        given: {
            appStarted: async (): Promise<void> => {
                const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
                state.app = moduleRef.createNestApplication();
                await state.app.init();
            },
        },
        get: {
            path: async (path: string): Promise<void> => {
                state.response = await request(requireApp().getHttpServer()).get(path);
            },
        },
        assert: {
            status: (expected: number): void => {
                expect(requireResponse().status).toBe(expected);
            },
            body: (expected: unknown): void => {
                expect(requireResponse().body).toEqual(expected);
            },
        },
        stop: async (): Promise<void> => {
            if (state.app === undefined) return;
            await state.app.close();
        },
    };
};
