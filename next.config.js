/** @type {import('next').NextConfig} */
const nextConfig = {
  // ✅ حالت خروجی برای Docker
  output: 'standalone',
  
  // ✅ تنظیمات آزمایشی
  experimental: {
    optimizeCss: false, // برای رفع مشکل critters
  },

  // ✅ تنظیمات تصاویر - فقط remotePatterns (جایگزین domains)
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.dummyjson.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'robohash.org',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'media.rawg.io',
        pathname: '/media/**',
      },
      {
        protocol: 'https',
        hostname: 'images.igdb.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**.rawg.io',
        pathname: '/**',
      }
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
  },

  // ✅ کامپایلر - فقط گزینه‌های معتبر
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // ✅ React Strict Mode
  reactStrictMode: true,

  // ✅ متغیرهای محیطی
  env: {
    NEXT_PUBLIC_RAWG_API_KEY: process.env.NEXT_PUBLIC_RAWG_API_KEY,
  },
}

module.exports = nextConfig