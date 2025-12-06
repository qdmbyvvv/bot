import { Injectable } from '@nestjs/common';

@Injectable()
export class MathService {  // Bu nom BotController bilan mos bo‘lishi kerak
  private users = new Map<number, { correct: number; total: number }>();

  initUser(chatId: number) {
    this.users.set(chatId, { correct: 0, total: 0 });
  }

  generateQuestion() {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    return { text: `${a} + ${b} = ?`, answer: a + b };
  }

  checkAnswer(chatId: number, isCorrect: boolean) {
    const user = this.users.get(chatId);
    if (!user) return;
    if (isCorrect) user.correct++;
    user.total++;
    this.users.set(chatId, user);
  }

  getResult(chatId: number) {
    return this.users.get(chatId);
  }

  // CRUD uchun metodlar
  create(dto: any) { return dto; }
  findAll() { return Array.from(this.users.entries()); }
  findOne(id: number) { return this.users.get(id); }
  update(id: number, dto: any) { return dto; }
  remove(id: number) { return this.users.delete(id); }
}
