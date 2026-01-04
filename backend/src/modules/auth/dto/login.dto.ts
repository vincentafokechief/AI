import { IsNotEmpty, IsPhoneNumber, IsString } from 'class-validator';

export class LoginDto {
  @IsPhoneNumber('NG')
  phoneNumber!: string;

  @IsString()
  @IsNotEmpty()
  otp!: string;
}
