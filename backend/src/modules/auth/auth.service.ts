import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { v4 as uuid } from 'uuid';
import { LoginDto } from './dto/login.dto';

interface Session {
  userId: string;
  phoneNumber: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async login(payload: LoginDto) {
    const otpBypass = this.configService.get<string>('OTP_BYPASS') === 'true';
    if (!otpBypass && payload.otp !== '123456') {
      throw new UnauthorizedException('Invalid OTP');
    }
    const session: Session = {
      userId: uuid(),
      phoneNumber: payload.phoneNumber,
    };
    const token = await this.jwtService.signAsync(session, {
      expiresIn: this.configService.get<string>('JWT_EXPIRES_IN') ?? '1d',
    });
    return { accessToken: token, userId: session.userId };
  }
}
