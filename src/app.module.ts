import { Module } from '@nestjs/common';
import { TelegramModule } from './bot/bot.module';

@Module({
  imports: [TelegramModule],
})
export class AppModule {}
