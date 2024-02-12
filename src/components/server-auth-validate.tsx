import {authOptions} from "@/auth-config";
import {getServerSession} from "next-auth";
import {redirect} from "next/navigation";

export async function ServerAuthValidate(component: any) {
  const session = await getServerSession(authOptions);

  if (session == null) return redirect("/");

  return component;
}