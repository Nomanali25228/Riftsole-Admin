import { NextResponse } from 'next/server';

export function middleware(request) {
    // Mock authentication check
    // In a real app, you would verify the session token with your auth provider
    const isAuthenticated = request.cookies.get('admin_session');
    const isLoginPage = request.nextUrl.pathname === '/login';

    if (!isAuthenticated && !isLoginPage) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    if (isAuthenticated && isLoginPage) {
        return NextResponse.redirect(new URL('/', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
