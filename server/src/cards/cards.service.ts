import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Card } from './entities/card.entity';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';

@Injectable()
export class CardsService {
  constructor(
    @InjectRepository(Card)
    private readonly cardsRepo: Repository<Card>,
  ) {}

  async getById(id: number): Promise<Card> {
    const card = await this.cardsRepo.findOneBy({ id });
    if (!card) throw new NotFoundException('Card not found');
    return card;
  }

  create(dto: CreateCardDto): Promise<Card> {
    const card = this.cardsRepo.create(dto);
    return this.cardsRepo.save(card);
  }

  async update(id: number, dto: UpdateCardDto): Promise<Card> {
    const card = await this.getById(id);
    Object.assign(card, dto);
    return this.cardsRepo.save(card);
  }

  async remove(id: number): Promise<{ success: boolean }> {
    const card = await this.getById(id);
    await this.cardsRepo.remove(card);
    return { success: true };
  }
}
