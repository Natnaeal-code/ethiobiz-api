
import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

interface RequestWithId extends Request {
  requestId: string;
}

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  private readonly logger = new Logger(RequestIdMiddleware.name);

  use(
    req: Request,
    res: Response,
    next: NextFunction,
  ): void {
    const requestId = randomUUID();

    (req as RequestWithId).requestId = requestId;

    res.setHeader('X-Request-Id', requestId);

    this.logger.log(
      `${req.method} ${req.originalUrl} - ${requestId}`,
    );

    next();
  }
}
