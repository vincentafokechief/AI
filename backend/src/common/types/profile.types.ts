export type EntityType = 'individual' | 'business';

export interface TaxProfile {
  userId: string;
  entityType: EntityType;
  occupation: string;
  monthlyIncomeRange: string;
  businessRegistered: boolean;
  staffCount?: number;
  vatRegistered: boolean;
  createdAt: Date;
  updatedAt: Date;
}
