import { Module } from '@nestjs/common';
import { MathService } from './bot.service';

@Module({
  providers: [MathService],
})
export class TelegramModule {}
