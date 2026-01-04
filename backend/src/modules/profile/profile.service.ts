import { Injectable } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { TaxProfile } from '../../common/types/profile.types';
import { TaxProfileDto } from './dto/tax-profile.dto';

@Injectable()
export class ProfileService {
  private profiles = new Map<string, TaxProfile>();

  upsertProfile(userId: string, dto: TaxProfileDto): TaxProfile {
    const now = new Date();
    const existing = this.profiles.get(userId);
    const profile: TaxProfile = {
      userId,
      occupation: dto.occupation,
      entityType: dto.entityType,
      monthlyIncomeRange: dto.monthlyIncomeRange,
      businessRegistered: dto.businessRegistered,
      staffCount: dto.staffCount,
      vatRegistered: dto.vatRegistered,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };
    this.profiles.set(userId, profile);
    return profile;
  }

  getProfile(userId: string): TaxProfile | undefined {
    return this.profiles.get(userId);
  }

  seedProfile(): TaxProfile {
    const sampleId = uuid();
    const sampleProfile: TaxProfile = {
      userId: sampleId,
      entityType: 'individual',
      occupation: 'Software Engineer',
      monthlyIncomeRange: '₦400k-₦600k',
      businessRegistered: false,
      staffCount: 0,
      vatRegistered: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.profiles.set(sampleId, sampleProfile);
    return sampleProfile;
  }
}
