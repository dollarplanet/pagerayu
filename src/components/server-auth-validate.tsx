import {authOptions} from "@/auth-config";
import {getServerSession} from "next-auth";
import {redirect} from "next/navigation";

export async function ServerAuthValidate(component: any) {
  const session = await getServerSession(authOptions);
  console.log(session);

  if (session == null) redirect("/");

  return component;
}