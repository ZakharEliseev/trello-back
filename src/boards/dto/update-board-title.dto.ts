import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length } from 'class-validator';

export class UpdateBoardTitleDto {
  @ApiProperty({ example: 'Новое название доски', description: 'Новое название', minLength: 1, maxLength: 200 })
  @IsString()
  @Length(1, 200)
  title: string;
}
