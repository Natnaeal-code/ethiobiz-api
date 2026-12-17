import {
  IsInt,
  IsNotEmpty,
  NotEquals,
} from 'class-validator';

export class AdjustStockDto {
  @IsNotEmpty()
  @IsInt()
  @NotEquals(0)
  change: number;
}