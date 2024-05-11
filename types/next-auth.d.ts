import {DefaultSession, DefaultUser} from "next-auth";

declare module "next-auth" {
  interface Session extends DefaultSession{
    role: string,
    user: {
      id: string,
      sponsor?: string,
      hasVoucher?: bool,
    } & DefaultSession['user'];
  }
  
  interface User extends DefaultUser{
    role: string,
    sponsor?: string,
    hasVoucher?: boolean,
  }
}
