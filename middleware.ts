import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Public routes and assets that should never require auth
  if (
    pathname === '/login' ||
    pathname === '/favicon.ico' ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api')
  ) {
    return NextResponse.next();
  }

  // Check for our auth cookie set by /api/login
  const isAuthed = req.cookies.has('st_auth');

  // If not authenticated, send to login and remember where they were going
  if (!isAuthed) {
    const url = req.nextUrl.clone();
    url.pathname = '/login';
    url.searchParams.set('next', pathname || '/');
    return NextResponse.redirect(url);
  }

  // Otherwise, allow the request through
  return NextResponse.next();
}

// Run middleware on all routes except Next internals and favicon
export const config = {
  matcher: ['/((?!_next/|api/|favicon.ico).*)'],
};
