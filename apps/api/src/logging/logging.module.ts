import { Module } from '@nestjs/common';
import { LoggerModule } from 'nestjs-pino';
import { generateUniqueId } from '@kasa/ids';
import type { DestinationStream } from 'pino';
import type { DynamicModule } from '@nestjs/common';
import type { IncomingMessage, ServerResponse } from 'node:http';

import { correlationIdHeader, pickCorrelationId } from './correlation-id.utils.js';

// every request gets a correlation id before any handler runs. nestjs-pino keeps the request's logger in
// async-local storage, so each log line carries its own request's id even when requests interleave.
const assignCorrelationId = (req: IncomingMessage, res: ServerResponse): string => {
    const correlationId = pickCorrelationId({
        header: req.headers[correlationIdHeader],
        generate: () => generateUniqueId('req'),
    });
    res.setHeader(correlationIdHeader, correlationId);

    return correlationId;
};

@Module({})
export class LoggingModule {
    static register({ destination }: { destination: DestinationStream }): DynamicModule {
        return {
            module: LoggingModule,
            imports: [
                LoggerModule.forRoot({
                    pinoHttp: [
                        {
                            genReqId: assignCorrelationId,
                            // pino-http tags every line logged during a request with `reqId`; ours is the correlation id.
                            customAttributeKeys: { reqId: 'correlationId' },
                            quietReqLogger: true,
                            // method, url and status only: headers carry tokens and cookies, which never reach a log.
                            serializers: {
                                req: (req: { method: string; url: string }) => ({ method: req.method, url: req.url }),
                                res: (res: { statusCode: number }) => ({ statusCode: res.statusCode }),
                            },
                        },
                        destination,
                    ],
                }),
            ],
        };
    }
}
