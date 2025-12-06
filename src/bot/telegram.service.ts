import { Injectable } from "@nestjs/common";
import { MathService } from "./bot.service";
import TelegramBot from "node-telegram-bot-api";

@Injectable()
export class TelegramService {
  private bot: TelegramBot;

  private currentQuestions = new Map<number, number>();

  constructor(private mathService: MathService) {
    const token = process.env.TELEGRAM_TOKEN;
    if (!token) throw new Error("BOT TOKEN .env faylda mavjud emas!");

    this.bot = new TelegramBot(token, { polling: true });
    this.startListeners();
  }

  startListeners() {
    this.bot.onText(/\/start/, (msg) => {
      const chatId = msg.chat.id;
      this.mathService.initUser(chatId);
      this.bot.sendMessage(chatId, "Salom! 10 ta matematik savol ketdi!");

      this.sendQuestion(chatId);
    });

    this.bot.on("message", (msg) => {
      const chatId = msg.chat.id;
      const text = msg.text;

      if (!this.currentQuestions.has(chatId)) return;

      const correctAnswer = this.currentQuestions.get(chatId);
      const userAnswer = Number(text);

      if (!isNaN(userAnswer)) {
        const isCorrect = userAnswer === correctAnswer;
        this.mathService.checkAnswer(chatId, isCorrect);

        this.sendQuestion(chatId);
      }
    });
  }

  sendQuestion(chatId: number) {
    const user = this.mathService.getResult(chatId);

    if (!user) {
      this.bot.sendMessage(chatId, "Xatolik: foydalanuvchi topilmadi.");
      return;
    }

    
    const q = this.mathService.generateQuestion();

    
    this.currentQuestions.set(chatId, q.answer);

   
    if (user.total < 10) {
      this.bot.sendMessage(chatId, `Savol ${user.total + 1}/10: ${q.text}`);
    } else {
      this.bot.sendMessage(
        chatId,
        `🔥 Test tugadi!\nTo‘g‘ri javoblar: ${user.correct}/10`
      )
      this.currentQuestions.delete(chatId);
    }
  }
}
