
import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';

import { ProductsService } from '../products/products.service.js';
import { Sale } from './sale.interface.js';

@Injectable()
export class SalesService {
  private sales: Sale[] = [];
  private nextId = 1;

  constructor(
    private readonly productsService: ProductsService,
  ) {}

  create(productId: number, quantity: number): Sale {
    const product = this.productsService.findOne(productId);

    if (quantity <= 0) {
      throw new BadRequestException(
        'Sale quantity must be greater than zero.',
      );
    }

    if (product.quantity < quantity) {
      throw new BadRequestException(
        'Insufficient stock for this sale.',
      );
    }

    const totalAmount = product.price * quantity;

    const sale: Sale = {
      id: this.nextId++,
      productId: product.id,
      productName: product.name,
      quantity,
      unitPrice: product.price,
      totalAmount,
      createdAt: new Date(),
    };

    this.productsService.update(productId, {
      quantity: product.quantity - quantity,
    });

    this.sales.push(sale);

    return sale;
  }

  findAll(): Sale[] {
    return this.sales;
  }

  findOne(id: number): Sale {
    const sale = this.sales.find((item) => item.id === id);

    if (!sale) {
      throw new BadRequestException(
        `Sale with ID ${id} not found.`,
      );
    }

    return sale;
  }
}
