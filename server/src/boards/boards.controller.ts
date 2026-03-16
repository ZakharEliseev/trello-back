import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { BoardsService } from './boards.service';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardTitleDto } from './dto/update-board-title.dto';
import { UpdateBoardLinkDto } from './dto/update-board-link.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Public } from '../common/decorators/public.decorator';
import { User } from '../users/entities/user.entity';

@ApiTags('Boards')
@ApiBearerAuth('JWT')
@UseGuards(JwtAuthGuard)
@Controller('boards')
export class BoardsController {
  constructor(private readonly boardsService: BoardsService) {}

  @Get()
  @ApiOperation({ summary: 'Получить все доски пользователя' })
  @ApiQuery({ name: 'author_id', type: Number, description: 'ID автора' })
  @ApiResponse({ status: 200, description: 'Список досок' })
  getBoards(@Query('author_id', ParseIntPipe) authorId: number) {
    return this.boardsService.getByAuthor(authorId);
  }

  @Post()
  @ApiOperation({ summary: 'Создать новую доску' })
  @ApiResponse({ status: 201, description: 'Доска создана' })
  createBoard(@Body() dto: CreateBoardDto) {
    return this.boardsService.create(dto);
  }

  @Public()
  @Get('shared/:shareHash')
  @ApiOperation({ summary: 'Получить доску по публичной ссылке (без авторизации)' })
  @ApiResponse({ status: 200, description: 'Доска с карточками' })
  @ApiResponse({ status: 404, description: 'Доска не найдена' })
  getSharedBoard(@Param('shareHash') shareHash: string) {
    return this.boardsService.getByShareHash(shareHash);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить доску по ID вместе с карточками' })
  @ApiResponse({ status: 200, description: 'Доска с карточками' })
  @ApiResponse({ status: 404, description: 'Доска не найдена' })
  getBoard(@Param('id', ParseIntPipe) id: number) {
    return this.boardsService.getById(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить доску (только владелец)' })
  @ApiResponse({ status: 200, description: 'Доска удалена' })
  @ApiResponse({ status: 403, description: 'Нет прав доступа' })
  removeBoard(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: User) {
    return this.boardsService.remove(id, user);
  }

  @Patch(':id/title')
  @ApiOperation({ summary: 'Изменить название доски (только владелец)' })
  @ApiResponse({ status: 200, description: 'Обновлённая доска' })
  updateTitle(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBoardTitleDto,
    @CurrentUser() user: User,
  ) {
    return this.boardsService.updateTitle(id, dto, user);
  }

  @Patch(':id/share-link')
  @ApiOperation({ summary: 'Установить или удалить публичную ссылку (только владелец)' })
  @ApiResponse({ status: 200, description: 'Обновлённая доска' })
  updateShareLink(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBoardLinkDto,
    @CurrentUser() user: User,
  ) {
    return this.boardsService.updateShareLink(id, dto, user);
  }
}
