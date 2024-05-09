import Auth from "next-auth";
import Google from "next-auth/providers/google";
import {prismaServer} from "./helpers/db";
import {sql} from "@vercel/postgres";

export const {auth, handlers, signIn, signOut} = Auth({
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
  session: {strategy: 'jwt'},
  callbacks: {
    async signIn({user, profile}) {
      if(user.email) {
        await prismaServer.user.upsert({
          create: {
            email: user.email,
            name: user.name,
            image: user.image,
            nickname: profile?.nickname,
            birthdate: profile?.birthdate,
            phoneNumber: profile?.phone_number,
          },
          update: {
            name: user.name,
            image: user.image,
            nickname: profile?.nickname,
            birthdate: profile?.birthdate,
            phoneNumber: profile?.phone_number,
          },
          where: {
            email: user.email,
          },
        });
      }
      return (user.email != null) && (user.email != undefined);
    },
    async session({session}) {
      const {rows} = await sql`select role from public.user where email = ${session.user.email}`;

      session.role = rows[0].role;

      return session;
    },

  },

});
