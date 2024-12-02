import { redirect } from "next/navigation";
import { currentSession } from "./current-session";
import { prismaServer } from "./db";

/**
 * Acts as middleware to intercept routes and ensure user authentication.
 */
export async function authenticatedRouteInterceptor(searchParams: any, isInvitation: boolean = false) {
  const session = await currentSession();

  if (!session) {
    redirect("/");
  }

  if (session.role === "SELLER") {
    const profileParams = (await searchParams).profile;
    if ((!profileParams && isInvitation) || !isInvitation) {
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
        redirect("/invitation?profile=1");
      }
    }
  }

  return session;
}