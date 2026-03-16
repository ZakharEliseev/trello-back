import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Board } from '../../boards/entities/board.entity';

@Entity('cards')
export class Card {
  @PrimaryGeneratedColumn()
  @ApiProperty({ example: 1 })
  id: number;

  @Column({ length: 200 })
  @ApiProperty({ example: 'Исправить баг входа', description: 'Название карточки' })
  title: string;

  @Column({ type: 'text', nullable: true })
  @ApiPropertyOptional({ example: 'Подробное описание задачи', description: 'Описание карточки' })
  description: string | null;

  @Column()
  @ApiProperty({ example: 1, description: 'ID доски' })
  board_id: number;

  @Column()
  @ApiProperty({ example: 0, description: 'Индекс колонки на доске (начиная с 0)' })
  table_id: number;

  @Column({ type: 'decimal', precision: 10, scale: 5 })
  @ApiProperty({ example: 1.0, description: 'Позиция для сортировки внутри колонки' })
  position: number;

  @ManyToOne(() => Board, (board) => board.cards, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'board_id' })
  board: Board;
}
