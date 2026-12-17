
import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';

import { ProductsService } from '../products/products.service.js';
import { InventoryGateway } from './inventory/inventory.gateway.js';

@Injectable()
export class InventoryService {
  constructor(
    private readonly productsService: ProductsService,
    private readonly inventoryGateway: InventoryGateway,
  ) {}

  findAll() {
    return this.productsService.findAll();
  }

  findOne(productId: number) {
    return this.productsService.findOne(productId);
  }

  adjustStock(productId: number, change: number) {
    const product = this.productsService.findOne(productId);

    const newQuantity = product.quantity + change;

    if (newQuantity < 0) {
      throw new BadRequestException(
        'Insufficient stock. Quantity cannot be negative.',
      );
    }

    const updatedProduct = this.productsService.update(productId, {
      quantity: newQuantity,
    });

    this.inventoryGateway.notifyStockUpdated(updatedProduct);

    return updatedProduct;
  }
}
