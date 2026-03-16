import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNumber, IsString, Length, Min } from 'class-validator';

export class CreateCardDto {
  @ApiProperty({ example: 'Исправить баг входа', description: 'Название карточки', minLength: 1, maxLength: 200 })
  @IsString()
  @Length(1, 200)
  title: string;

  @ApiProperty({ example: 1, description: 'ID доски' })
  @IsInt()
  @Min(1)
  board_id: number;

  @ApiProperty({ example: 1, description: 'Индекс колонки (начиная с 0)' })
  @IsInt()
  @Min(0)
  table_id: number;

  @ApiProperty({ example: 1.0, description: 'Позиция для сортировки' })
  @IsNumber()
  position: number;
}
