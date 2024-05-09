import {auth} from "@/auth-config";

export async function middleware() {
  // return NextResponse.redirect(new URL('/home', request.url));
  await auth();
}

export const config = {
  matcher: '/in/:path*',
};