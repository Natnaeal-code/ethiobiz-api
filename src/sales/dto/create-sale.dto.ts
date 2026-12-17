import {
  IsInt,
  IsPositive,
  IsNotEmpty,
} from 'class-validator';

export class CreateSaleDto {
  @IsNotEmpty()
  @IsInt()
  @IsPositive()
  productId: number;

  @IsNotEmpty()
  @IsInt()
  @IsPositive()
  quantity: number;
}