import { Module } from '@nestjs/common';

import { SkeletonController } from './skeleton.controller.js';

// the walking skeleton's throwaway page (phase 0.3b), until 0.11's frontend replaces it.
@Module({ controllers: [SkeletonController] })
export class SkeletonModule {}
