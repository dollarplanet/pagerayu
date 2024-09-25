import {NextRequest, NextResponse} from "next/server";

function relativeURL(req: NextRequest, pathname: string) {
  const url = req.nextUrl.clone();
  url.pathname = pathname;
  return url;
}

export function middleware(request: NextRequest) {
  if(process.env.SITE_STATUS == "DEVELOPMENT") {
    return NextResponse.redirect(relativeURL(request, "/raise/ongoing"));
  }
}

export const config = {
  matcher: [
    '/((?!raise/ongoing|image|fonts|infitation-thumb|payments|templates|logo-b.png|_next|favicon.ico).*)',
  ],
};