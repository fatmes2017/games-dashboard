# راهنمای مشارکت در پروژه

## نحوه مشارکت
1. پروژه را Fork کنید
2. Branch جدید ایجاد کنید (`git checkout -b feature/amazing-feature`)
3. تغییرات را Commit کنید (`git commit -m 'Add some amazing feature'`)
4. Branch را Push کنید (`git push origin feature/amazing-feature`)
5. Pull Request ایجاد کنید

## استانداردهای کدنویسی
- از TypeScript استفاده کنید
- کامپوننت‌ها باید 'use client' داشته باشند
- از absolute imports استفاده کنید (`@/components/...`)
- تست بنویسید
- کامنت‌های مفید اضافه کنید

## ساختار کامیت‌ها
- `feat:` ویژگی جدید
- `fix:` رفع باگ
- `docs:` مستندات
- `style:` فرمت کد
- `refactor:` بازسازی کد
- `test:` تست
- `chore:` وظایف عمومی