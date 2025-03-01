import { NextRequest } from "next/server";
import { MiddlewareConfig } from "./middleware-config";

export async function middleware(request: NextRequest) {
  // Exclude home from the middleware
  if (request.nextUrl.pathname === "/") {
    return;
  }

  const config = new MiddlewareConfig(request);

  // Apply middleware in order
  return await config.withDevelopmentStatus()
  .then((c) => c?.withProtectedRoute())
  .then((c) => c?.withSellerProfileCheck())
  .then((c) => c?.finishMiddleware());
}

export const config = {
  matcher: [
    '/((?!raise/ongoing|common|contact|exception|themes|fonts|payments|_next|icon.ico|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
  runtime: 'nodejs',
};