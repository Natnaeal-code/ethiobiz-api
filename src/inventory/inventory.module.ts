import { Module } from '@nestjs/common';

import { InventoryController } from './inventory.controller.js';
import { InventoryService } from './inventory.service.js';
import { ProductsModule } from '../products/products.module.js';
import { SecurityModule } from '../security/security.module.js';
import { InventoryGateway } from './inventory/inventory.gateway.js';

@Module({
  imports: [ProductsModule, SecurityModule],
  controllers: [InventoryController],
  providers: [InventoryService, InventoryGateway],
})
export class InventoryModule {}