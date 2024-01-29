import {prismaServer} from "@/helpers/db";
import {PrismaAdapter} from "@auth/prisma-adapter";
import NextAuth, {AuthOptions} from "next-auth";
import Google from "next-auth/providers/google";

export const authOptions: AuthOptions = {
  adapter: PrismaAdapter(prismaServer) as any,
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          prompt: "consent",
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
  }
};

const handler = NextAuth(authOptions);

export {handler as GET, handler as POST};