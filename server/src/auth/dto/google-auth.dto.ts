import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class GoogleAuthDto {
  @ApiProperty({ description: 'Google OAuth2 ID-токен' })
  @IsString()
  idToken: string;
}
