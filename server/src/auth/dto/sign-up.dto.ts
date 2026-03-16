import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, Length } from 'class-validator';

export class SignUpDto {
  @ApiProperty({ example: 'Иван Иванов', description: 'Имя пользователя', minLength: 2, maxLength: 50 })
  @IsString()
  @Length(2, 50)
  name: string;

  @ApiProperty({ example: 'ivan@example.com', description: 'Email адрес' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'securepass123', description: 'Пароль', minLength: 8, maxLength: 50 })
  @IsString()
  @Length(8, 50)
  password: string;
}
