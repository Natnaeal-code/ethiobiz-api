
import { Module } from '@nestjs/common';

import { AiController } from './ai.controller.js';
import { AiService } from './ai.service.js';
import { ReportsModule } from '../reports/reports.module.js';
import { SecurityModule } from '../security/security.module.js';

@Module({
  imports: [ReportsModule, SecurityModule],
  controllers: [AiController],
  providers: [AiService],
  exports: [AiService],
})
export class AiModule {}
