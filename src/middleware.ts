import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

export async function middleware(request: NextRequest) {
  // If user is hitting an admin page or admin API
  if (request.nextUrl.pathname.startsWith('/admin') || request.nextUrl.pathname.startsWith('/api/admin')) {
    
    // Allow access to the login page itself
    if (request.nextUrl.pathname === '/admin/login') {
      return NextResponse.next();
    }

    const session = request.cookies.get('admin_session');

    // If no valid session, redirect to login page (for pages) or return 401 (for APIs)
    if (!session || !session.value) {
      return redirectToLogin(request);
    }

    try {
      const secret = new TextEncoder().encode(process.env.SESSION_SECRET);
      await jwtVerify(session.value, secret);
    } catch (error) {
      // Invalid or expired token
      return redirectToLogin(request);
    }
  }

  return NextResponse.next();
}

function redirectToLogin(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.redirect(new URL('/admin/login', request.url));
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
};
