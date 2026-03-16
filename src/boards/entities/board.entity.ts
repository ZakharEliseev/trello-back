import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { User } from '../../users/entities/user.entity';
import { Card } from '../../cards/entities/card.entity';

@Entity('boards')
export class Board {
  @PrimaryGeneratedColumn()
  @ApiProperty({ example: 1 })
  id: number;

  @Column({ length: 200 })
  @ApiProperty({ example: 'Мой проект', description: 'Название доски' })
  title: string;

  @Column()
  @ApiProperty({ example: 1, description: 'ID автора доски' })
  author_id: number;

  @Column({ nullable: true })
  @ApiPropertyOptional({ example: 'abc123def456abc123def456abc12345', description: 'MD5 хэш публичной ссылки' })
  share_hash: string | null;

  @ManyToOne(() => User, (user) => user.boards, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'author_id' })
  author: User;

  @OneToMany(() => Card, (card) => card.board, { eager: false })
  cards: Card[];
}
