
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { static as serveStatic } from 'express';
import { join } from 'node:path';
import helmet from 'helmet';

import { AppModule } from './app.module.js';
import { LoggingInterceptor } from './common/interceptors/logging/logging.interceptor.js';
import { HttpExceptionFilter } from './common/filters/http-exception/http-exception.filter.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Security HTTP headers
  app.use(helmet());

  // Serve uploaded product images
  app.use(
    '/uploads',
    serveStatic(join(process.cwd(), 'uploads')),
  );

  // Cross-Origin Resource Sharing
  app.enableCors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
    credentials: true,
  });

  // Global request validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Global logging interceptor
  app.useGlobalInterceptors(new LoggingInterceptor());

  // Global exception filter
  app.useGlobalFilters(new HttpExceptionFilter());

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
