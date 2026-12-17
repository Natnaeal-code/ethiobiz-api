
import {
  Injectable,
  InternalServerErrorException,
  ServiceUnavailableException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenAI } from '@google/genai';

import { ReportsService } from '../reports/reports.service.js';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private readonly ai: GoogleGenAI;
  private readonly model = 'gemini-3.5-flash-lite';

  constructor(
    private readonly configService: ConfigService,
    private readonly reportsService: ReportsService,
  ) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');

    if (!apiKey) {
      throw new InternalServerErrorException(
        'Gemini API key is not configured.',
      );
    }

    this.ai = new GoogleGenAI({ apiKey });
  }

  async generateBusinessInsights() {
    const report = this.reportsService.getOverview();

    const prompt = `
You are an AI business analyst helping a small business in Ethiopia.

Analyze the following business report:

${JSON.stringify(report, null, 2)}

Important instructions:
- All monetary values are in Ethiopian Birr (ETB), never dollars.
- Use only the figures provided in the report.
- Do not invent missing information or assume customer behavior.
- Do not claim a product needs restocking unless its stock is zero.
- If stock is available, report the exact remaining quantity.
- If there are no sales, explain that there is not enough sales data.

Provide:
1. A brief summary of business performance.
2. Sales insights.
3. Inventory and stock observations.
4. Practical recommendations for improving the business.

Use clear, simple language suitable for a small business owner.
`;

    try {
      const interaction = await this.ai.interactions.create(
        {
          model: this.model,
          input: prompt,
          store: false,
          generation_config: {
            temperature: 0.4,
            max_output_tokens: 1000,
            thinking_level: 'low',
          },
        },
        {
          timeout: 30000,
        },
      );

      if (!interaction.output_text) {
        throw new Error('Gemini returned an empty response.');
      }

      return {
        generatedAt: new Date().toISOString(),
        insights: interaction.output_text,
      };
    } catch (error) {
      this.logger.error(
        'Gemini business-insights request failed.',
        error instanceof Error ? error.message : String(error),
      );

      throw new ServiceUnavailableException(
        'AI business insights are temporarily unavailable. Please try again later.',
      );
    }
  }
}
