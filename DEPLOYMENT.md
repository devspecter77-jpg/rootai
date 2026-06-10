# 🚀 Railway Deploy Qo'llanmasi

## 📋 Bosqichlar:

### 1. Railway Account
1. https://railway.app/ ga boring
2. GitHub bilan login qiling
3. Dashboard'ga kiring

### 2. GitHub Repository
```bash
# Git init qiling (agar yo'q bo'lsa)
git init
git add .
git commit -m "Initial commit"

# GitHub'ga push qiling
git remote add origin https://github.com/USERNAME/rootai-bot.git
git push -u origin main
```

### 3. Railway'da proyekt yaratish

#### A. Railway Dashboard'da:
1. **New Project** tugmasini bosing
2. **Deploy from GitHub repo** tanlang
3. `rootai-bot` repository'ni tanlang

#### B. Database'larni qo'shing:
1. **New** → **Database** → **PostgreSQL**
2. **New** → **Database** → **Redis**

Railway avtomatik environment variable yaratadi:
- `DATABASE_URL`
- `REDIS_URL`

### 4. Environment Variables

Railway Dashboard'da **Variables** bo'limiga kiring:

```env
TELEGRAM_BOT_TOKEN=8646825702:AAEKwiuly8aSwUc8eCLDGQqw7BXGEYNzq2Q
HUGGINGFACE_API_KEY=your_huggingface_api_key
NODE_ENV=production
```

PostgreSQL va Redis variable'lari avtomatik qo'shiladi!

### 5. Deploy

Railway avtomatik deploy qiladi:
- ✅ Code push qilsangiz
- ✅ Variable o'zgarsa
- ✅ Manual restart qilsangiz

### 6. Monitoring

Railway Dashboard'da:
- 📊 Logs ko'ring
- 📈 Metrics ko'ring
- 🔄 Restart qiling

## 🎯 Railway CLI (ixtiyoriy)

```bash
# CLI o'rnatish
npm install -g @railway/cli

# Login
railway login

# Proyekt ulash
railway link

# Deploy
railway up

# Logs ko'rish
railway logs

# Environment variables
railway variables
```

## 💡 Production Checklist

- ✅ GitHub repository public/private
- ✅ `.env` file `.gitignore`'da
- ✅ PostgreSQL Railway'da
- ✅ Redis Railway'da
- ✅ TELEGRAM_BOT_TOKEN o'rnatilgan
- ✅ HUGGINGFACE_API_KEY o'rnatilgan
- ✅ Bot BotFather'da webhook'siz

## 🐛 Troubleshooting

### Bot ishlamayapti?
```bash
railway logs
```

### Database connect bo'lmayapti?
Railway'da PostgreSQL service'ini tekshiring

### Redis xato bermoqda?
Railway'da Redis service'ini tekshiring

## 💰 Xarajatlar

### Free Tier:
- ✅ $5 credit/oy
- ✅ ~500 soat
- ✅ Kichik botlar uchun yetarli

### Agar free tugasa:
- 💳 Credit card qo'shing
- 📊 Xarajat ~$3-5/oy

## 🔐 Security

Railway'da:
- ✅ HTTPS avtomatik
- ✅ Environment variable'lar xavfsiz
- ✅ Database private network

## 📈 Scale qilish

Kerakli bo'lganda:
- Vertical scale: CPU/RAM oshirish
- Horizontal scale: Worker'lar qo'shish

## ✅ Deploy tayyor!

Bot URL: `https://rootai-bot.up.railway.app`

Telegram'da `/start` buyrug'ini yuboring!
