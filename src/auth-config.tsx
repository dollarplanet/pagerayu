import Auth from "next-auth";
import Google from "next-auth/providers/google";
import {prismaServer} from "./helpers/db";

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
    signIn: '/signin',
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
          },
          where: {
            email: user.email,
          },
          update: {},
        });
      }
      return (user.email != null) && (user.email != undefined);
    },
  },
});
