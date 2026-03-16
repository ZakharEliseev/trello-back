import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, Matches } from 'class-validator';

export class UpdateBoardLinkDto {
  @ApiPropertyOptional({
    example: 'abc123def456abc1',
    description: 'MD5 хэш публичной ссылки (32 hex символа). Не передавать или передать null, чтобы отключить публичный доступ.',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  @Matches(/^[a-f0-9]{32}$/, { message: 'shareHash must be a valid MD5 hash' })
  shareHash?: string | null;
}
