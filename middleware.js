import { NextResponse } from 'next/server';
import { verifyToken } from './app/lib/auth';

export async function middleware(request) {
  const path = request.nextUrl.pathname;
  const token = request.cookies.get('token')?.value;

  const protectedRoutes = ['/dashboard'];
  const isProtected = protectedRoutes.some(route => path.startsWith(route));

  const authRoutes = ['/login', '/signup'];
  const isAuthRoute = authRoutes.includes(path);

  if (isProtected && !token) {
    return NextResponse.redirect(new URL('/login', request.nextUrl));
  }

  if (isAuthRoute && token) {
    try {
      verifyToken(token);
      return NextResponse.redirect(new URL('/dashboard', request.nextUrl));
    } catch (error) {
      // Token is invalid, proceed with auth route
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};

