import {auth} from "@/auth-config";

import {redirect} from "next/navigation";

export async function ServerAuthValidate(component: any) {
  const session = await auth();

  if (session == null) return redirect("/");

  return component;
}