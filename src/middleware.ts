import {NextRequest, NextResponse} from "next/server";

function relativeURL(req: NextRequest, pathname: string) {
  const url = req.nextUrl.clone();
  url.pathname = pathname;
  return url;
}

export async function middleware(request: NextRequest) {
  if((process.env.SITE_STATUS === "DEVELOPMENT") && !["/", "/contact"].includes(request.nextUrl.pathname)) {
    return NextResponse.redirect(relativeURL(request, "/raise/ongoing"));
  }
}

export const config = {
  matcher: [
    '/((?!raise/ongoing|common|exception|themes|fonts|payments|_next|icon.ico|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
  runtime: 'nodejs',  
};