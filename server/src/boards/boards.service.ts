import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Board } from './entities/board.entity';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardTitleDto } from './dto/update-board-title.dto';
import { UpdateBoardLinkDto } from './dto/update-board-link.dto';
import { User } from '../users/entities/user.entity';

@Injectable()
export class BoardsService {
  constructor(
    @InjectRepository(Board)
    private readonly boardsRepo: Repository<Board>,
  ) {}

  getByAuthor(authorId: number): Promise<Board[]> {
    return this.boardsRepo.findBy({ author_id: authorId });
  }

  async getById(id: number): Promise<Board> {
    const board = await this.boardsRepo.findOne({
      where: { id },
      relations: ['cards'],
      order: { cards: { position: 'ASC' } },
    });
    if (!board) throw new NotFoundException('Board not found');
    return board;
  }

  async getByShareHash(shareHash: string): Promise<Board> {
    const board = await this.boardsRepo.findOne({
      where: { share_hash: shareHash },
      relations: ['cards'],
      order: { cards: { position: 'ASC' } },
    });
    if (!board) throw new NotFoundException('Board not found');
    return board;
  }

  create(dto: CreateBoardDto): Promise<Board> {
    const board = this.boardsRepo.create(dto);
    return this.boardsRepo.save(board);
  }

  async updateTitle(id: number, dto: UpdateBoardTitleDto, user: User): Promise<Board> {
    const board = await this.findOwnedBoard(id, user.id);
    board.title = dto.title;
    return this.boardsRepo.save(board);
  }

  async updateShareLink(id: number, dto: UpdateBoardLinkDto, user: User): Promise<Board> {
    const board = await this.findOwnedBoard(id, user.id);
    board.share_hash = dto.shareHash ?? null;
    return this.boardsRepo.save(board);
  }

  async remove(id: number, user: User): Promise<{ success: boolean }> {
    const board = await this.findOwnedBoard(id, user.id);
    await this.boardsRepo.remove(board);
    return { success: true };
  }

  private async findOwnedBoard(id: number, userId: number): Promise<Board> {
    const board = await this.boardsRepo.findOneBy({ id });
    if (!board) throw new NotFoundException('Board not found');
    if (board.author_id !== userId) throw new ForbiddenException();
    return board;
  }
}
