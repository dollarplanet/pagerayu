import { NextRequest, NextResponse } from "next/server";
import { currentSession } from "./helpers/current-session";
import { prismaServer } from "./helpers/db";
import { permissionEnum } from "@prisma/client";
import { isForbidden } from "./helpers/is-forbidden";

export class MiddlewareConfig {
  constructor(private request: NextRequest, private session: Awaited<ReturnType<typeof currentSession>>) {}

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
   * Middleware yang akan di-apply jika dalam mode DEVELOPMENT
   * @returns MiddlewareConfig | undefined
   */
  public async withDevelopmentStatus(): Promise<MiddlewareConfig | undefined> {
    const config = await prismaServer.config.findFirst();

    if (config?.isDevelopment) {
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

    if (!this.session) {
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

    if (!this.session) return this;

    if (this.session.role !== "SELLER") return this;

    if (isInvitation && this.request.nextUrl.searchParams.has("profile")) return this;

    const user = await prismaServer.user.findUniqueOrThrow({
      where: {
        email: this.session.email,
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

  /**
   * Middleware yang akan mengecek apakah user memiliki permission untuk mengakses halaman
   * @returns MiddlewareConfig | undefined
   */
  public async withPageForbiddenCheck(): Promise<MiddlewareConfig | undefined> {    
    if (!this.session) return this;
    
    /**
     * Daftar route yang perlu dicek permissionnya
     */
    const permissionRecord: Record<string, permissionEnum> = {
      "/checkout": "CHECKOUT_VIEW",
      "/create": "INVITATION_CREATE",
      "/invitation": "INVITATION_VIEW",
      "/invitation/remove": "INVITATION_DELETE",
      "/invitation/success": "INVITATION_VIEW",
      "/seller": "SELLER_VIEW",
      "/transaction": "TRANSACTION_VIEW",
      "/transaction/cancel": "TRANSACTION_CANCEL",
      "/trash": "TRASH_VIEW",
      "/trash/delete-forever": "TRASH_DELETE",
      "/trash/restore": "TRASH_RESTORE",
    };

    if (await isForbidden(this.session.role, permissionRecord[this.request.nextUrl.pathname])) {
      this.redirectUrl = "/raise/forbidden";
      return undefined;
    }

    return this;
  }
}