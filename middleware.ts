import { auth } from '@/auth';
import { NextResponse } from 'next/server';

/**
 * Middleware to protect routes that require authentication
 */
export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoggedIn = !!req.auth;

  // Public routes
  const publicRoutes = ['/', '/login', '/register', '/pricing', '/features', '/about'];
  const isPublicRoute = publicRoutes.includes(pathname);

  // Auth routes
  const authRoutes = ['/login', '/register'];
  const isAuthRoute = authRoutes.includes(pathname);

  // Redirect logged-in users away from auth routes
  if (isLoggedIn && isAuthRoute) {
    return NextResponse.redirect(new URL('/today', req.url));
  }

  // Redirect non-logged-in users to login for protected routes
  if (!isLoggedIn && !isPublicRoute) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
