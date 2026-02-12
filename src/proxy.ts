import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  // ✅ بررسی صحیح توکن از cookie و header
  const token = request.cookies.get('token')?.value || 
                request.headers.get('authorization')?.replace('Bearer ', '');
  
  const path = request.nextUrl.pathname;
  
  // مسیرهای عمومی که نیاز به احراز هویت ندارند
  const isPublicPage = path === '/login' || 
                      path === '/register' || 
                      path === '/' ||
                      path.startsWith('/games') || 
                      path.startsWith('/api') ||
                      path.includes('.') ||
                      path.startsWith('/_next');

  // مسیرهای محافظت شده
  const isProtectedRoute = path.startsWith('/dashboard') ||
                          path.startsWith('/products') ||
                          path.startsWith('/users') ||
                          path.startsWith('/settings');

  // اگر صفحه عمومی است، اجازه دسترسی بده
  if (isPublicPage) {
    return NextResponse.next();
  }

  // اگر توکن وجود ندارد و مسیر محافظت شده است، به لاگین هدایت کن
  if (!token && isProtectedRoute) {
    const url = new URL('/login', request.url);
    url.searchParams.set('callbackUrl', path);
    return NextResponse.redirect(url);
  }

  // اگر توکن وجود دارد و در صفحه لاگین است، به داشبورد هدایت کن
  if (token && path === '/login') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|images|fonts).*)',
  ],
};