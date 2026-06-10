import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Telegraf, Context } from 'telegraf';
import { AiService } from '../ai/ai.service';
// import { UserService } from '../user/user.service';
// import { ImageService } from '../image/image.service';

@Injectable()
export class TelegramService implements OnModuleInit {
  private bot: Telegraf;

  constructor(
    private configService: ConfigService,
    private aiService: AiService,
    // private userService: UserService,
    // private imageService: ImageService,
  ) {
    const token = this.configService.get<string>('TELEGRAM_BOT_TOKEN');
    this.bot = new Telegraf(token);
  }

  async onModuleInit() {
    this.setupCommands();
    this.bot.launch();
    console.log('✅ Telegram bot started successfully');
  }

  private setupCommands() {
    // Start command
    this.bot.command('start', async (ctx: Context) => {
      await ctx.reply(
        `👋 Salom, ${ctx.from.first_name}!\n\n` +
        `🎨 Men RootAI - AI asosli rasm generatsiya qiluvchi botman!\n\n` +
        `📝 Menga qanday rasm kerakligini yozing va men uni yaratib beraman.\n\n` +
        `Buyruqlar:\n` +
        `/image <tavsif> - Rasm yaratish\n` +
        `/help - Yordam`
      );
    });

    // Help command
    this.bot.command('help', async (ctx: Context) => {
      await ctx.reply(
        `🤖 RootAI Bot - Qo'llanma\n\n` +
        `📸 Rasm yaratish:\n` +
        `/image Qora sher tog'da turibdi\n\n` +
        `💡 Maslahatlar:\n` +
        `• Aniq va batafsil tavsif bering\n` +
        `• Ingliz yoki o'zbek tilida yozishingiz mumkin\n` +
        `• Rasm yaratilishi 30-60 soniya davom etadi\n\n` +
        `❓ Savollar bo'lsa, menga shunchaki yozing!`
      );
    });

    // Image generation command
    this.bot.command('image', async (ctx: Context) => {
      if (!ctx.message || !('text' in ctx.message)) return;
      const prompt = ctx.message.text.replace('/image', '').trim();

      if (!prompt) {
        await ctx.reply('❌ Iltimos, rasm tavsifini kiriting!\n\nMisol: /image Qora sher tog\'da turibdi');
        return;
      }

      await ctx.reply(
        `⏳ Rasm yaratilmoqda...\n\n` +
        `📝 Tavsif: ${prompt}\n\n` +
        `Iltimos, kuting! Bu 30-60 soniya davom etishi mumkin.`
      );

      try {
        // Generate image
        const imageBuffer = await this.aiService.generateImage(prompt);
        
        // Send image to user
        await ctx.replyWithPhoto(
          { source: imageBuffer },
          { caption: `✅ Tayyor!\n\n📝 "${prompt}"` }
        );
      } catch (error) {
        console.error('Image generation failed:', error);
        await ctx.reply(
          `❌ Xatolik yuz berdi!\n\n` +
          `Iltimos, qaytadan urinib ko'ring yoki boshqa tavsif bering.`
        );
      }
    });

    // Handle text messages
    this.bot.on('text', async (ctx: Context) => {
      if (ctx.message && 'text' in ctx.message) {
        const text = ctx.message.text;
        
        // Skip if it's a command
        if (text.startsWith('/')) return;

        await ctx.reply(
          `💡 Rasm yaratish uchun:\n/image ${text}\n\n` +
          `Yoki /help buyrug'ini yuboring`
        );
      }
    });
  }
}
