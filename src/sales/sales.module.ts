import { Module } from '@nestjs/common';

import { SalesController } from './sales.controller.js';
import { SalesService } from './sales.service.js';
import { ProductsModule } from '../products/products.module.js';
import { SecurityModule } from '../security/security.module.js';

@Module({
  imports: [ProductsModule, SecurityModule],
  controllers: [SalesController],
  providers: [SalesService],
  exports: [SalesService],
})
export class SalesModule {}