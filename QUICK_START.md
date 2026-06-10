# ⚡ RootAI Bot - Tezkor Boshlash

## 🔄 Windows restart qilgandan keyin:

### 1️⃣ Docker Desktop'ni ishga tushiring
- Start menu → Docker Desktop
- Yashil "Running" ko'rsatkichini kuting

### 2️⃣ Terminal'da loyiha papkasiga kiring
```bash
cd C:\Users\Javohir\Desktop\RootAI
```

### 3️⃣ Docker tekshiruv
```bash
docker --version
```
Natija: `Docker version 4.77.0`

### 4️⃣ PostgreSQL va Redis ishga tushiring
```bash
docker-compose up -d
```

Kutilayotgan natija:
```
✅ Creating rootai-postgres ... done
✅ Creating rootai-redis    ... done
```

### 5️⃣ Dependencies o'rnatish
```bash
npm install
```

### 6️⃣ .env fayl yaratish
```bash
copy .env.example .env
```

### 7️⃣ .env ni tahrirlang

`.env` faylini oching va faqat shu qatorni to'ldiring:
```env
HUGGINGFACE_API_KEY=hf_xxxxxxxxxx
```

**Hugging Face API key olish:**
1. https://huggingface.co/join → Ro'yxatdan o'ting
2. https://huggingface.co/settings/tokens → Access Tokens
3. **New token** → Token yarating → Nusxa oling
4. `.env` ga joylashtiring

### 8️⃣ Bot ishga tushirish
```bash
npm run start:dev
```

Muvaffaqiyatli ishga tushsa:
```
✅ RootAI Bot is running on port 3000
📱 Telegram bot is active
```

### 9️⃣ Test qiling!

Telegram'da:
1. Botni qidiring (siz yaratgan bot username)
2. `/start` - Botni boshlash
3. `/image Qora sher tog'da turibdi` - Rasm yaratish

---

## 🐛 Xatolar bo'lsa:

### Docker ishlamayapti?
```bash
# Docker Desktop oching va 1-2 daqiqa kuting
```

### "docker-compose" tanilmayapti?
```bash
# "docker compose" (bo'sh joy bilan) ishlatib ko'ring
docker compose up -d
```

### Port 5432 band?
```bash
# Boshqa PostgreSQL o'chirilganiga ishonch hosil qiling
```

---

## ✅ Hammasi tayyor!

Restart qiling va START.md faylni oching! 🚀
