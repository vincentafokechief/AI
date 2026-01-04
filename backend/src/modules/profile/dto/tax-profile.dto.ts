import {
  IsBoolean,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { EntityType } from '../../../common/types/profile.types';

export class TaxProfileDto {
  @IsIn(['individual', 'business'])
  entityType!: EntityType;

  @IsString()
  @IsNotEmpty()
  occupation!: string;

  @IsString()
  @IsNotEmpty()
  monthlyIncomeRange!: string;

  @IsBoolean()
  businessRegistered!: boolean;

  @IsBoolean()
  vatRegistered!: boolean;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5000)
  staffCount?: number;
}
