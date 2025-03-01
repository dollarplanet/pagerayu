import { NextRequest, NextResponse } from "next/server";
import { currentSession } from "./helpers/current-session";

export class MiddlewareConfig {
  constructor(private request: NextRequest) { }

  /**
   * URL redirect yang akan di-apply di akhir middleware
   */
  private redirectUrl: string | undefined;
 
  /**
   * Mengembalikan URL relatif berdasarkan URL saat ini buat kebutuhan redirect
   * @param pathname Pathname yang akan di-apply
   * @returns URL relatif
   */
  private relativeURL(pathname: string) {
    const url = this.request.nextUrl.clone();
    url.pathname = pathname;
    return url;
  }

  /**
   * Dipanggil di akhir middleware untuk mengembalikan NextResponse
   * @returns NextResponse jika redirectUrl terdefinisi
   */
  public finishMiddleware(): NextResponse | undefined {
    if (this.redirectUrl) {
      return NextResponse.redirect(this.relativeURL(this.redirectUrl));
    }
  }

  /**
   * Middleware yang akan di-apply jika SITE_STATUS adalah DEVELOPMENT
   * @returns MiddlewareConfig | undefined
   */
  public async withDevelopmentStatus(): Promise<MiddlewareConfig | undefined> {
    if (process.env.SITE_STATUS === "DEVELOPMENT") {
      this.redirectUrl = "/raise/ongoing";
      return undefined;
    }

    return this;
  }

  /**
   * Middleware yang akan di-apply jika route perlu dilindungi dengan auth
   * @returns MiddlewareConfig | undefined
   */
  public async withProtectedRoute(): Promise<MiddlewareConfig | undefined> {
    /**
     * Daftar route yang perlu dilindungi
     */
    const routes = [
      "/checkout",
      "/create",
      "/invitation",
      "/seller",
      "/transaction",
      "/trash"
    ];

    // Cek apakah route saat ini perlu dilindungi
    const isProtected = routes.some((route) => this.request.nextUrl.pathname.startsWith(route));
    if (!isProtected) {
      return this;
    }

    const session = await currentSession();
  
    if (!session) {
      this.redirectUrl = "/";
      return undefined;
    }
    
    return this;
  }

  /**
   * Middleware yang akan mengecek apakah profile seller sudah lengkap
   * @returns MiddlewareConfig | undefined
   */
  public async withSellerProfileCheck(): Promise<MiddlewareConfig | undefined> {
    return this;
  }
}