import { NextRequest, NextResponse } from "next/server";

export class MiddlewareConfig {
  constructor(private request: NextRequest) { }

  private redirectUrl: string | undefined;

  private relativeURL(pathname: string) {
    const url = this.request.nextUrl.clone();
    url.pathname = pathname;
    return url;
  }

  public finishMiddleware(): NextResponse | undefined {
    if (this.redirectUrl) {
      return NextResponse.redirect(this.relativeURL(this.redirectUrl));
    }
  }

  public withDevelopmentStatus(): MiddlewareConfig | undefined {
    if (process.env.SITE_STATUS === "DEVELOPMENT") {
      this.redirectUrl = "/raise/ongoing";
      return undefined;
    }

    return this;
  }

  public withProtectedRoute(): MiddlewareConfig | undefined {
    return this;
  }
}