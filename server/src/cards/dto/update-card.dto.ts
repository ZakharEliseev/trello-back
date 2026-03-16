import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNumber, IsOptional, IsString, Length, Min } from 'class-validator';

export class UpdateCardDto {
  @ApiPropertyOptional({ example: 'Новое название', description: 'Название карточки' })
  @IsOptional()
  @IsString()
  @Length(1, 200)
  title?: string;

  @ApiPropertyOptional({ example: 'Описание задачи', description: 'Описание карточки', maxLength: 400 })
  @IsOptional()
  @IsString()
  @Length(0, 400)
  description?: string;

  @ApiPropertyOptional({ example: 2, description: 'Индекс колонки' })
  @IsOptional()
  @IsInt()
  @Min(0)
  table_id?: number;

  @ApiPropertyOptional({ example: 2.5, description: 'Позиция для сортировки' })
  @IsOptional()
  @IsNumber()
  position?: number;

  @ApiPropertyOptional({ example: 1, description: 'ID доски' })
  @IsOptional()
  @IsInt()
  @Min(1)
  board_id?: number;
}
