
import { Test, TestingModule } from '@nestjs/testing';
import { InventoryService } from './inventory.service.js';
import { ProductsService } from '../products/products.service.js';
import { InventoryGateway } from './inventory/inventory.gateway.js';

describe('InventoryService', () => {
  let service: InventoryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InventoryService,
        {
          provide: ProductsService,
          useValue: {
            findAll: vi.fn(),
            findOne: vi.fn(),
            update: vi.fn(),
          },
        },
        {
          provide: InventoryGateway,
          useValue: {
            notifyStockUpdated: vi.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<InventoryService>(InventoryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
