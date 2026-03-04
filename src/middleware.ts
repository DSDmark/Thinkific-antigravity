import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    // Mock authentication check based on a cookie or a header
    // Note: LocalStorage is client-side only, so for middleware we mock a session check.
    // In a real app we'd check for a JWT cookie here.

    // Since we rely on localStorage for the mock, and middleware runs on the server, 
    // typical route protection for this mock will have to be a robust client-side redirect 
    // or checking a mock cookie if we set one. 
    // For the sake of the exercise, let's allow paths, but demonstrate the structure of a real middleware:

    /*
    const hasToken = request.cookies.get('token');
    
    if (request.nextUrl.pathname.startsWith('/enrollments') || request.nextUrl.pathname.startsWith('/courses/take')) {
      if (!hasToken) {
         return NextResponse.redirect(new URL('/users/sign_in', request.url));
      }
    }
    */

    return NextResponse.next();
}

export const config = {
    matcher: ['/enrollments/:path*', '/courses/take/:path*'],
};
