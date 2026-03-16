import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, Length } from 'class-validator';

export class SignInDto {
  @ApiProperty({ example: 'ivan@example.com', description: 'Email адрес' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'securepass123', description: 'Пароль', minLength: 8, maxLength: 50 })
  @IsString()
  @Length(8, 50)
  password: string;
}
