import { NextRequest, NextResponse } from "next/server";
import { currentSession } from "./helpers/current-session";
import { prismaServer } from "./helpers/db";

export class MiddlewareConfig {
  constructor(private request: NextRequest) {}

  /**
   * URL redirect yang akan di-apply di akhir middleware
   */
  private redirectUrl: string | undefined;

  /**
   * Dipanggil di akhir middleware untuk mengembalikan NextResponse
   * @returns NextResponse jika redirectUrl terdefinisi
   */
  public finishMiddleware(): NextResponse | undefined {
    if (this.redirectUrl) {
      const url = this.request.nextUrl.clone();
      return NextResponse.redirect(url.origin + this.redirectUrl);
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
    const pathname = this.request.nextUrl.pathname;
    const isInvitation = pathname.startsWith("/invitation");
    const session = await currentSession();

    if (!session) return this;

    if (session.role !== "SELLER") return this;

    if (isInvitation && this.request.nextUrl.searchParams.has("profile")) return this;

    const user = await prismaServer.user.findUniqueOrThrow({
      where: {
        email: session.email,
      },
      select: {
        phoneNumber: true,
        address: true,
        name: true,
      },
    });

    if (!user.phoneNumber || !user.address || !user.name) {
      this.redirectUrl = "/invitation?profile=1";
      return undefined;
    }

    return this;
  }
}