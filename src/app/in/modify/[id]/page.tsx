import {auth} from "@/auth-config";
import {ServerAuthValidate} from "@/components/server-auth-validate";
import getStatusCreator from "@/repositories/invitation/get-status-creator";

import dynamic from 'next/dynamic';
import {redirect} from "next/navigation";

const Component = dynamic(() => import("./client"));

export default async function({params}: any) {
  const session = await auth();
  let res: Awaited<ReturnType<typeof getStatusCreator>> = {
    status: 0,
    creator: "",
  };
  
  try {
    res =  await getStatusCreator(params.id);
  } catch(err) {
    return redirect("/raise/forbidden");
  }

  if ((res.creator !== session?.user.email) || (res.status >= 30)) {
    return redirect("/raise/forbidden");
  }

  return await ServerAuthValidate(<Component params={params} />);
}