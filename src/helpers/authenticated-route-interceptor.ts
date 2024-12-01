import { redirect } from "next/navigation";
import { currentSession } from "./current-session";
import { prismaServer } from "./db";

/**
 * Acts as middleware to intercept routes and ensure user authentication.
 */
export async function authenticatedRouteInterceptor(searchParams: any) {
  const session = await currentSession();

  if (!session) {
    redirect("/");
  }

  if (session.role === "SELLER") {
    const profileParams = (await searchParams).profile;
    if (!profileParams) {
      const user = await prismaServer.user.findUniqueOrThrow({
        where: {
          email: session.email,
        },
        select: {
          image: true,
          phoneNumber: true,
          address: true,
        },
      });

      if (!user.image || !user.phoneNumber || !user.address) {
        redirect("?profile=1");
      }
    }
  }

  return session;
}