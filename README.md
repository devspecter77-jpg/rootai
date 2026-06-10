# 🎨 RootAI Bot

AI asosli rasm generatsiya qiluvchi professional Telegram bot.

## 🚀 Xususiyatlar

- ✅ AI rasm generatsiyasi (Stable Diffusion XL)
- ✅ Queue tizimi (Redis + Bull)
- ✅ PostgreSQL database
- ✅ TypeScript + NestJS
- ✅ Professional arxitektura
- ✅ Foydalanuvchi statistikasi

## 📋 Talablar

- Node.js 18+
- PostgreSQL 14+
- Redis 7+
- Hugging Face API key

## 🛠️ O'rnatish

### 1. Dependencies o'rnatish
```bash
npm install
```

### 2. Environment o'rnatish
```bash
cp .env.example .env
```

`.env` faylini tahrirlang:
```env
TELEGRAM_BOT_TOKEN=8646825702:AAEKwiuly8aSwUc8eCLDGQqw7BXGEYNzq2Q
HUGGINGFACE_API_KEY=your_api_key_here
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=rootai_bot
REDIS_HOST=localhost
REDIS_PORT=6379
```

### 3. PostgreSQL va Redis ishga tushirish

#### Docker bilan (tavsiya etiladi):
```bash
docker run --name rootai-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=rootai_bot -p 5432:5432 -d postgres:14
docker run --name rootai-redis -p 6379:6379 -d redis:7
```

### 4. Hugging Face API key olish

1. https://huggingface.co/ ga ro'yxatdan o'ting
2. Settings > Access Tokens > New token
3. Token yarating va `.env` ga qo'shing

### 5. Botni ishga tushirish

```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

## 🎯 Buyruqlar

- `/start` - Botni boshlash
- `/image <tavsif>` - Rasm yaratish
- `/stats` - Statistika
- `/help` - Yordam

## 📦 Arxitektura

```
src/
├── main.ts              # Entry point
├── app.module.ts        # Root module
├── telegram/            # Telegram bot logic
├── ai/                  # AI generation + Queue
├── user/                # User management
└── image/               # Image records
```

## 🔄 Queue tizimi

- **Redis + Bull** - Asinxron image generation
- Bir nechta foydalanuvchi parallel ishlashi mumkin
- Automatic retry on failure

## 🗄️ Database Schema

### Users
- `id` - UUID
- `telegramId` - Telegram user ID
- `username` - Username
- `imagesGenerated` - Soni

### Images
- `id` - UUID
- `prompt` - Tavsif
- `imageUrl` - Rasm URL
- `status` - pending/processing/completed/failed
- `userId` - User relation

## 🚧 Keyingi bosqichlar

- [ ] Cloud storage (S3/Cloudinary)
- [ ] Webhook qo'shish
- [ ] Rasm real-time yuborish
- [ ] Sticker generator
- [ ] Logo generator
- [ ] Video generator

## 📝 Litsenziya

MIT

## 👨‍💻 Muallif

RootAI Development Team
