import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Board } from '../../boards/entities/board.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  @ApiProperty({ example: 1 })
  id: number;

  @Column()
  @ApiProperty({ example: 'Иван Иванов', description: 'Имя пользователя' })
  name: string;

  @Column({ unique: true })
  @ApiProperty({ example: 'ivan@example.com', description: 'Email адрес' })
  email: string;

  @Column({ nullable: true, select: false })
  password: string | null;

  @OneToMany(() => Board, (board) => board.author)
  boards: Board[];
}
