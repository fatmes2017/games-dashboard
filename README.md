# 🎮 گیم‌دش - داشبورد مدیریت بازی‌ها

## 📋 توضیحات پروژه
یک داشبورد مدیریت کامل با Next.js 14، Chakra UI و Tailwind CSS که از دو سرویس DummyJSON و RAWG API استفاده می‌کند.

## 🚀 ویژگی‌ها
- سیستم احراز هویت با JWT
- داشبورد مدیریت با آمار لحظه‌ای
- مدیریت کاربران و محصولات
- نمایش لیست بازی‌ها با فیلترهای پیشرفته
- کامپوننت Select پیشرفته با مجازی‌سازی
- واکنش‌گرا برای موبایل، تبلت و دسکتاپ
- پشتیبانی کامل از RTL

## 🛠 تکنولوژی‌ها
- Next.js 14 (App Router)
- TypeScript
- Chakra UI
- Tailwind CSS
- React Query
- Axios
- React Virtualized
- Headless UI

## 📦 نصب و راه‌اندازی

### پیش‌نیازها
- Node.js 18+
- npm یا yarn

### مراحل نصب

1. کلون کردن پروژه:
\`\`\`bash
git clone https://github.com/yourusername/games-dashboard.git
cd games-dashboard
\`\`\`

2. نصب وابستگی‌ها:
\`\`\`bash
npm install
\`\`\`

3. تنظیم متغیرهای محیطی:
\`\`\`bash
cp .env.example .env.local
\`\`\`
سپس کلید API خود را در فایل .env.local قرار دهید.

4. اجرای پروژه:
\`\`\`bash
npm run dev
\`\`\`

## 🔑 اطلاعات ورود دمو
- **نام کاربری**: emilys
- **رمز عبور**: emilyspass

## 🐳 اجرا با Docker

### Build و Run:
\`\`\`bash
# Build image
docker build -t games-dashboard .

# Run container
docker run -p 3000:3000 -e NEXT_PUBLIC_RAWG_API_KEY=your_key games-dashboard
\`\`\`

### با Docker Compose:
\`\`\`bash
docker-compose up -d
\`\`\`

## 📁 ساختار پروژه
\`\`\`
src/
├── app/                    # صفحات و routing
├── components/            # کامپوننت‌های reusable
├── hooks/                 # custom hooks
├── services/             # سرویس‌های API
├── types/                # TypeScript types
└── utils/                # توابع کمکی
\`\`\`

## 🌐 API های استفاده شده
- [DummyJSON](https://dummyjson.com) - کاربران و محصولات
- [RAWG API](https://rawg.io/apidocs) - بازی‌ها

## 📝 لایسنس
MIT

## 🤝 مشارکت
مشارکت‌های شما در پروژه بسیار خوش‌آمد می‌باشد. لطفاً:
1. Fork کنید
2. Branch جدید بسازید
3. تغییرات را اعمال کنید
4. Pull Request ارسال کنید