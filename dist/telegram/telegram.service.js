"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelegramService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const telegraf_1 = require("telegraf");
const ai_service_1 = require("../ai/ai.service");
let TelegramService = class TelegramService {
    constructor(configService, aiService) {
        this.configService = configService;
        this.aiService = aiService;
        const token = this.configService.get('TELEGRAM_BOT_TOKEN');
        this.bot = new telegraf_1.Telegraf(token);
    }
    async onModuleInit() {
        this.setupCommands();
        this.bot.launch();
        console.log('✅ Telegram bot started successfully');
    }
    setupCommands() {
        this.bot.command('start', async (ctx) => {
            await ctx.reply(`👋 Salom, ${ctx.from.first_name}!\n\n` +
                `🎨 Men RootAI - AI asosli rasm generatsiya qiluvchi botman!\n\n` +
                `📝 Menga qanday rasm kerakligini yozing va men uni yaratib beraman.\n\n` +
                `Buyruqlar:\n` +
                `/image <tavsif> - Rasm yaratish\n` +
                `/help - Yordam`);
        });
        this.bot.command('help', async (ctx) => {
            await ctx.reply(`🤖 RootAI Bot - Qo'llanma\n\n` +
                `📸 Rasm yaratish:\n` +
                `/image Qora sher tog'da turibdi\n\n` +
                `💡 Maslahatlar:\n` +
                `• Aniq va batafsil tavsif bering\n` +
                `• Ingliz yoki o'zbek tilida yozishingiz mumkin\n` +
                `• Rasm yaratilishi 30-60 soniya davom etadi\n\n` +
                `❓ Savollar bo'lsa, menga shunchaki yozing!`);
        });
        this.bot.command('image', async (ctx) => {
            if (!ctx.message || !('text' in ctx.message))
                return;
            const prompt = ctx.message.text.replace('/image', '').trim();
            if (!prompt) {
                await ctx.reply('❌ Iltimos, rasm tavsifini kiriting!\n\nMisol: /image Qora sher tog\'da turibdi');
                return;
            }
            await ctx.reply(`⏳ Rasm yaratilmoqda...\n\n` +
                `📝 Tavsif: ${prompt}\n\n` +
                `Iltimos, kuting! Bu 30-60 soniya davom etishi mumkin.`);
            try {
                const imageBuffer = await this.aiService.generateImage(prompt);
                await ctx.replyWithPhoto({ source: imageBuffer }, { caption: `✅ Tayyor!\n\n📝 "${prompt}"` });
            }
            catch (error) {
                console.error('Image generation failed:', error);
                await ctx.reply(`❌ Xatolik yuz berdi!\n\n` +
                    `Iltimos, qaytadan urinib ko'ring yoki boshqa tavsif bering.`);
            }
        });
        this.bot.on('text', async (ctx) => {
            if (ctx.message && 'text' in ctx.message) {
                const text = ctx.message.text;
                if (text.startsWith('/'))
                    return;
                await ctx.reply(`💡 Rasm yaratish uchun:\n/image ${text}\n\n` +
                    `Yoki /help buyrug'ini yuboring`);
            }
        });
    }
};
exports.TelegramService = TelegramService;
exports.TelegramService = TelegramService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        ai_service_1.AiService])
], TelegramService);
//# sourceMappingURL=telegram.service.js.map