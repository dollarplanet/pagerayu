import {auth} from "@/auth-config";
import {NextRequest, NextResponse} from "next/server";

/**
 * Middleware function to handle authentication for pages under '/in/'.
 *
 * This function will be called by Next.js for every request to a page
 * that matches the pattern defined in the config object.
 *
 * The function will check if the user is logged in and has the appropriate
 * role to access the page. If the user is not logged in or doesn't have
 * the required role, the user will be redirected to the login page or
 * a forbidden page, depending on the case.
 *
 * @param {NextRequest} request The request object from Next.js
 * @returns {Promise<NextResponse>} A promise that resolves to a response object
 */
export async function middleware(request: NextRequest) {
  const session = await auth();

  if(!session) {
    // User is not logged in, redirect to login page
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Check if the user has the required role to access the page
  if((session.role !== 'seller' && session.role !== 'consumer') && (
    request.url.includes('/in/invitation') ||
    request.url.includes('/in/checkout') ||
    request.url.includes('/in/transaction') ||
    request.url.includes('/in/report') ||
    request.url.includes('/in/trash') ||
    request.url.includes('/in/comment') ||
    request.url.includes('/in/modify')
  )) {
    // User doesn't have the required role, redirect to forbidden page
    return NextResponse.redirect(new URL('/raise/forbidden', request.url));
  }

  if(session.role !== 'admin' && request.url.includes('/in/admin')) {
    // User doesn't have the required role, redirect to forbidden page
    return NextResponse.redirect(new URL('/raise/forbidden', request.url));
  }

  if(session.role !== 'owner' && request.url.includes('/in/owner')) {
    // User doesn't have the required role, redirect to forbidden page
    return NextResponse.redirect(new URL('/raise/forbidden', request.url));
  }

  if(request.url.includes('/in/create') && !request.url.includes('?id=')) {
    return NextResponse.redirect(new URL('/raise/forbidden', request.url));
  }
}


export const config = {
  matcher: '/in/:path*',
};