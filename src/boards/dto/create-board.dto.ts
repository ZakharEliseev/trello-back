import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsString, Length, Min } from 'class-validator';

export class CreateBoardDto {
  @ApiProperty({ example: 'Мой проект', description: 'Название доски', minLength: 1, maxLength: 200 })
  @IsString()
  @Length(1, 200)
  title: string;

  @ApiProperty({ example: 1, description: 'ID автора доски' })
  @IsInt()
  @Min(1)
  author_id: number;
}
