import { z } from 'zod';
import type { DynamicModule } from '@nestjs/common';
import { Body, Controller, Get, HttpCode, Inject, Module, Post } from '@nestjs/common';

import { ZodValidationPipe } from '../validation/zod-validation.pipe.js';

// routes that exist only in tests, to drive the pipe and the filter through the real http stack.

export const thingSchema = z.object({ name: z.string().min(1) });

export type Thing = z.infer<typeof thingSchema>;

export type ThingRecorder = { record: (thing: Thing) => void };

const THING_RECORDER = Symbol('ThingRecorder');

export const secretFailureDetail = 'TestRoutesController.fail: secret internal detail';

@Controller('test')
class TestRoutesController {
    constructor(@Inject(THING_RECORDER) private readonly recorder: ThingRecorder) {}

    @Post('things')
    @HttpCode(201)
    create(@Body(new ZodValidationPipe(thingSchema)) thing: Thing): { received: Thing } {
        this.recorder.record(thing);

        return { received: thing };
    }

    @Get('fail')
    fail(): never {
        throw new Error(secretFailureDetail);
    }
}

@Module({})
export class TestRoutesModule {
    static register({ recorder }: { recorder: ThingRecorder }): DynamicModule {
        return {
            module: TestRoutesModule,
            controllers: [TestRoutesController],
            providers: [{ provide: THING_RECORDER, useValue: recorder }],
        };
    }
}
