
import { Module } from '@nestjs/common';

import { ReportsController } from './reports.controller.js';
import { ReportsService } from './reports.service.js';
import { SalesModule } from '../sales/sales.module.js';
import { ProductsModule } from '../products/products.module.js';
import { SecurityModule } from '../security/security.module.js';

@Module({
  imports: [SalesModule, ProductsModule, SecurityModule],
  controllers: [ReportsController],
  providers: [ReportsService],
  exports: [ReportsService],
})
export class ReportsModule {}
