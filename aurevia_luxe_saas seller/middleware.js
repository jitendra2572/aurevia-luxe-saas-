import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Protect everything except auth and static files
  const publicPaths = [
    '/login', 
    '/register', 
    '/forgot-password', 
    '/reset-password',
    '/favicon.ico', 
    '/api/auth/login', 
    '/api/auth/register-seller',
    '/api/auth/send-otp',
    '/api/auth/forgot-password',
    '/api/auth/reset-password'
  ];
  const isPublicPath = publicPaths.some(path => pathname.startsWith(path));

  if (!isPublicPath) {
    const token = request.cookies.get('aurevia_seller_token')?.value;

    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    try {
      const payloadPart = token.split('.')[1];
      const payload = JSON.parse(atob(payloadPart.replace(/-/g, '+').replace(/_/g, '/')));
      
      if (payload.role !== 'seller' && payload.role !== 'admin') {
        return NextResponse.redirect(new URL('/login', request.url));
      }
    } catch (e) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
