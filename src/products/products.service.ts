
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { randomUUID } from 'node:crypto';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

import { fileTypeFromBuffer } from 'file-type';
import sharp from 'sharp';

import { Product } from './product.interface.js';

@Injectable()
export class ProductsService {
  private products: Product[] = [];
  private nextId = 1;

  create(product: Omit<Product, 'id' | 'createdAt'>): Product {
    const newProduct: Product = {
      id: this.nextId++,
      ...product,
      createdAt: new Date(),
    };

    this.products.push(newProduct);

    return newProduct;
  }

  findAll(): Product[] {
    return this.products;
  }

  findOne(id: number): Product {
    const product = this.products.find(
      (product) => product.id === id,
    );

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return product;
  }

  update(
    id: number,
    updates: Partial<Omit<Product, 'id' | 'createdAt'>>,
  ): Product {
    const product = this.findOne(id);

    Object.assign(product, updates);

    return product;
  }

  remove(id: number): Product {
    const product = this.findOne(id);

    this.products = this.products.filter(
      (item) => item.id !== id,
    );

    return product;
  }

  async uploadImage(id: number, imageBuffer: Buffer): Promise<Product> {
    this.findOne(id);

    // Identify the real file type from its contents.
    const fileType = await fileTypeFromBuffer(imageBuffer);

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
    ];

    if (!fileType || !allowedTypes.includes(fileType.mime)) {
      throw new BadRequestException(
        'Only JPEG, PNG, and WebP images are allowed.',
      );
    }

    const filename = `${randomUUID()}.webp`;

    const uploadDirectory = join(
      process.cwd(),
      'uploads',
      'products',
    );

    await mkdir(uploadDirectory, { recursive: true });

    const filePath = join(uploadDirectory, filename);

    try {
      await sharp(imageBuffer)
        .rotate()
        .resize({
          width: 1200,
          height: 1200,
          fit: 'inside',
          withoutEnlargement: true,
        })
        .webp({ quality: 80 })
        .toFile(filePath);
    } catch {
      throw new BadRequestException('Invalid or corrupted image.');
    }

    return this.update(id, {
      imagePath: `/uploads/products/${filename}`,
    });
  }
}
