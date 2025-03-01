import { NextRequest } from "next/server";
import { MiddlewareConfig } from "./middleware-config";

export async function middleware(request: NextRequest) {
  // Exclude home from the middleware
  if (request.nextUrl.pathname === "/") {
    return;
  }

  const config = new MiddlewareConfig(request);

  // Apply middleware in order
  config
    .withDevelopmentStatus()
    ?.withProtectedRoute();

  return config.finishMiddleware();
}

export const config = {
  matcher: [
    '/((?!raise/ongoing|common|contact|exception|themes|fonts|payments|_next|icon.ico|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
  runtime: 'nodejs',
};