export interface TaxBand {
  upTo: number;
  rate: number;
}

export interface TaxRuleConfig {
  taxCode: string;
  bands?: TaxBand[];
  flatRate?: number;
  exemptions?: {
    entityType?: ('individual' | 'business')[];
    vatRegistered?: boolean;
    businessRegistered?: boolean;
    maxRevenue?: number;
  };
  levyAmount?: number;
  frequency: 'monthly' | 'annual';
  version: string;
}
