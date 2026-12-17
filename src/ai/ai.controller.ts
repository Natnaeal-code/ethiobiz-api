
import {
  Controller,
  Get,
  UseGuards,
} from '@nestjs/common';

import { AiService } from './ai.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard.js';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(
    private readonly aiService: AiService,
  ) {}

  @Get('business-insights')
  generateBusinessInsights() {
    return this.aiService.generateBusinessInsights();
  }
}
