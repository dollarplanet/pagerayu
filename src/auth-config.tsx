import {PrismaAdapter} from "@auth/prisma-adapter";
import Auth from "next-auth";
import {prismaServer} from "@/helpers/db";
import Google from "next-auth/providers/google";

export const { auth, handlers, signIn, signOut } = Auth({
  adapter: PrismaAdapter(prismaServer) as any,
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code"
        }
      }
    }),
  ],
  theme: {
    colorScheme: "light",
  },
  pages: {
    signIn: '/',
    signOut: '/profile',
  },
  callbacks: {
    async session({session, user}) {
      session.role = user.role;
      session.user.sponsor = user.sponsor;
      session.user.id = user.id;
      return session;
    },
  }
});
