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
    signIn: '/',
    signOut: '/',
  },
  cookies: {
    pkceCodeVerifier: {
      name: "next-auth.pkce.code_verifier",
      options: {
        httpOnly: true,
        sameSite: "none",
        path: "/",
        secure: true,
      },
    },
  },
  session: {strategy: 'jwt'},
  callbacks: {
    async signIn({user, profile}) {
      if(user.email) {
        const userExists = await prismaServer.user.count({
          where: {
            email: user.email
          }
        });

        if(userExists === 0) {
          await prismaServer.user.create({
            data: {
              email: user.email,
              name: user.name,
              image: user.image,
              nickname: profile?.nickname,
            },
          });
        }
      }
      return (user.email != null) && (user.email != undefined);
    },
  },
});
