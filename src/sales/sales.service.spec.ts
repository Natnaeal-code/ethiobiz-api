
import { Test, TestingModule } from '@nestjs/testing';
import { SalesService } from './sales.service.js';
import { ProductsService } from '../products/products.service.js';

describe('SalesService', () => {
  let service: SalesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SalesService,
        {
          provide: ProductsService,
          useValue: {
            findAll: vi.fn(),
            findOne: vi.fn(),
            update: vi.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<SalesService>(SalesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
