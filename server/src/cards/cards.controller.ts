import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CardsService } from './cards.service';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Cards')
@ApiBearerAuth('JWT')
@UseGuards(JwtAuthGuard)
@Controller('cards')
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Get(':id')
  @ApiOperation({ summary: 'Получить карточку по ID' })
  @ApiResponse({ status: 200, description: 'Данные карточки' })
  @ApiResponse({ status: 404, description: 'Карточка не найдена' })
  getCard(@Param('id', ParseIntPipe) id: number) {
    return this.cardsService.getById(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать новую карточку' })
  @ApiResponse({ status: 201, description: 'Карточка создана' })
  createCard(@Body() dto: CreateCardDto) {
    return this.cardsService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Обновить карточку' })
  @ApiResponse({ status: 200, description: 'Обновлённая карточка' })
  @ApiResponse({ status: 404, description: 'Карточка не найдена' })
  updateCard(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCardDto) {
    return this.cardsService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить карточку' })
  @ApiResponse({ status: 200, description: 'Карточка удалена' })
  @ApiResponse({ status: 404, description: 'Карточка не найдена' })
  deleteCard(@Param('id', ParseIntPipe) id: number) {
    return this.cardsService.remove(id);
  }
}
