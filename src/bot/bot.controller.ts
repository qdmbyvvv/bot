import { Controller, Post, Get, Patch, Delete, Body, Param } from '@nestjs/common';
import { MathService } from './bot.service';
import { AnswerDto } from './dto/answer.dto';
import { UpdateBotDto } from './dto/update_bot.dto';

@Controller('bot')
export class BotController {
  constructor(private readonly botService: MathService) {}

  // Foydalanuvchi yaratish
  @Post()
  create(@Body() AnswerDto: AnswerDto) {
    return this.botService.create(AnswerDto);
  }

  // Barcha foydalanuvchilar / natijalarni olish
  @Get()
  findAll() {
    return this.botService.findAll();
  }

  // Foydalanuvchi / natijani ID bo‘yicha olish
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.botService.findOne(Number(id));
  }

  // Foydalanuvchi / natijani yangilash
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateBotDto: UpdateBotDto) {
    return this.botService.update(Number(id), updateBotDto);
  }

  // Foydalanuvchini / natijani o‘chirish
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.botService.remove(Number(id));
  }
}
