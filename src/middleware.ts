import { NextRequest } from "next/server";
import { MiddlewareConfig } from "./middleware-config";
import { currentSession } from "./helpers/current-session";

export async function middleware(request: NextRequest) {
  // Exclude home from the middleware
  if (request.nextUrl.pathname === "/") {
    return;
  }

  const session = await currentSession();

  const config = new MiddlewareConfig(request, session);

  // Apply middleware in order
  await config.withDevelopmentStatus()
  .then((c) => c?.withProtectedRoute())
  .then((c) => c?.withPageForbiddenCheck())
  .then((c) => c?.withSellerProfileCheck());

  return config.finishMiddleware();
}

export const config = {
  matcher: [
    '/((?!raise/ongoing|common|contact|exception|themes|fonts|payments|_next|icon.ico|favicon.ico|sitemap.xml|robots.txt|katalog|thumbnail).*)',
  ],
  runtime: 'nodejs',
};