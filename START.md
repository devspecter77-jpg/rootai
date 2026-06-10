# 🚀 RootAI Bot - Ishga tushirish

## ✅ Docker o'rnatilgandan keyin:

### 1. Docker ishlayotganini tekshiring
```bash
docker --version
docker-compose --version
```

Ko'rinishi kerak:
```
Docker version 24.x.x
Docker Compose version 2.x.x
```

### 2. PostgreSQL va Redis ishga tushiring
```bash
docker-compose up -d
```

Bu buyruq:
- ✅ PostgreSQL yaratadi (port 5432)
- ✅ Redis yaratadi (port 6379)
- ✅ Background'da ishlaydi

### 3. Dependencies o'rnating
```bash
npm install
```

### 4. Environment setup
```bash
copy .env.example .env
```

`.env` faylini oching va quyidagilarni to'ldiring:

```env
# Bot token allaqachon bor
TELEGRAM_BOT_TOKEN=8646825702:AAEKwiuly8aSwUc8eCLDGQqw7BXGEYNzq2Q

# Bu yerga Hugging Face API key kerak
HUGGINGFACE_API_KEY=hf_xxxxxxxxxxxxxxxxxxxxxxxxx

# Qolganlari tayyor
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=rootai_bot
REDIS_HOST=localhost
REDIS_PORT=6379
PORT=3000
NODE_ENV=development
```

### 5. Hugging Face API key olish

1. https://huggingface.co/ - Ro'yxatdan o'ting
2. **Profile** → **Settings** → **Access Tokens**
3. **New token** tugmasi
4. Token nomi: `RootAI Bot`
5. **Generate** → Token'ni nusxa oling
6. `.env` fayliga qo'shing

### 6. Bot ishga tushiring!
```bash
npm run start:dev
```

Ko'rishingiz kerak:
```
✅ RootAI Bot is running on port 3000
📱 Telegram bot is active
```

### 7. Botni test qiling

Telegram'da botingizni qidiring va:
- `/start` - Botni boshlash
- `/image Qora sher tog'da turibdi` - Rasm yaratish

---

## 🐛 Muammolar?

### Docker ishlamayapti?
```bash
# Docker Desktop'ni ishga tushiring (Windows taskbar'da ko'ring)
```

### Port band?
```bash
# Eski container'larni o'chiring
docker-compose down
docker-compose up -d
```

### Dependencies xatosi?
```bash
# node_modules'ni tozalang
rmdir /s /q node_modules
npm install
```

### Database connect bo'lmayapti?
```bash
# PostgreSQL ishlayotganini tekshiring
docker ps
```

Ko'rishingiz kerak:
```
CONTAINER ID   IMAGE         STATUS
xxxxx          postgres:14   Up 2 minutes
xxxxx          redis:7       Up 2 minutes
```

---

## 📊 Foydali buyruqlar:

```bash
# Container'larni ko'rish
docker ps

# Logs ko'rish
docker-compose logs

# To'xtatish
docker-compose down

# Qayta ishga tushirish
docker-compose restart

# Bot logs
# Terminal'da ko'rinadi
```

---

## ✅ Tayyor!

Agar hammasi ishlab tursa, Telegram'da botingizga `/start` yuboring! 🎉
