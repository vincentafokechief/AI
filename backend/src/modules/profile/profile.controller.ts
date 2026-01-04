import { Body, Controller, Post } from '@nestjs/common';
import { TaxProfileDto } from './dto/tax-profile.dto';
import { ProfileService } from './profile.service';

@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Post('tax')
  upsertProfile(@Body() payload: TaxProfileDto) {
    const userId = 'demo-user';
    return this.profileService.upsertProfile(userId, payload);
  }
}
