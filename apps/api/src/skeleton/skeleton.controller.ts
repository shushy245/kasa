import { Controller, Get, Header } from '@nestjs/common';

import { skeletonPage } from './skeleton-page.utils.js';

@Controller('skeleton')
export class SkeletonController {
    @Get()
    @Header('content-type', 'text/html; charset=utf-8')
    page(): string {
        return skeletonPage;
    }
}
