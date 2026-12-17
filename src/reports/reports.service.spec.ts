import { Test, TestingModule } from '@nestjs/testing';
import { ReportsService } from './reports.service.js';
import { SalesService } from '../sales/sales.service.js';
import { ProductsService } from '../products/products.service.js';

describe('ReportsService', () => {
  let service: ReportsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReportsService,
        {
          provide: SalesService,
          useValue: {},
        },
        {
          provide: ProductsService,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<ReportsService>(ReportsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});