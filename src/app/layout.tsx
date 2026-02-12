
import type { Metadata } from 'next';
import { Vazirmatn } from 'next/font/google';
import { Providers } from './providers';
import './globals.css';

const vazir = Vazirmatn({
  subsets: ['arabic'],
  display: 'swap',
  variable: '--font-vazir',
});

export const metadata: Metadata = {
  title: {
    default: 'گیم‌دش | داشبورد مدیریت بازی‌ها',
    template: '%s | گیم‌دش'
  },
  description: 'داشبورد مدیریت بازی‌های ویدیویی با Next.js و Chakra UI',
  keywords: ['بازی', 'داشبورد', 'مدیریت', 'RAWG', 'Next.js'],
  authors: [{ name: 'Games Dashboard Team' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable}>
      <body className="font-sans antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}