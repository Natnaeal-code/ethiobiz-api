import { Injectable } from '@nestjs/common';

import { SalesService } from '../sales/sales.service.js';
import { ProductsService } from '../products/products.service.js';

@Injectable()
export class ReportsService {
  constructor(
    private readonly salesService: SalesService,
    private readonly productsService: ProductsService,
  ) {}

  getOverview() {
    const sales = this.salesService.findAll();
    const products = this.productsService.findAll();

    const totalRevenue = sales.reduce(
      (total, sale) => total + sale.totalAmount,
      0,
    );

    const totalSales = sales.length;

    const bestSellingProducts = products.map((product) => {
      const soldQuantity = sales
        .filter((sale) => sale.productId === product.id)
        .reduce((total, sale) => total + sale.quantity, 0);

      return {
        productId: product.id,
        productName: product.name,
        soldQuantity,
      };
    });

    const stockOverview = products.map((product) => ({
      productId: product.id,
      productName: product.name,
      currentStock: product.quantity,
    }));

    return {
      totalRevenue,
      totalSales,
      bestSellingProducts,
      stockOverview,
    };
  }
}