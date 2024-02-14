import {authOptions} from "@/auth-config";
import {ServerAuthValidate} from "@/components/server-auth-validate";
import getStatusCreator from "@/repositories/server/invitation/get-status-creator";
import {getServerSession} from "next-auth";
import dynamic from 'next/dynamic';
import {redirect} from "next/navigation";

const Component = dynamic(() => import("./client"));

export default async function({params}: any) {
  const session = await getServerSession(authOptions);
  let res: Awaited<ReturnType<typeof getStatusCreator>> = {
    status: 0,
    creator: "",
  };
  
  try {
    res =  await getStatusCreator(params.id);
  } catch(err) {
    return redirect("/raise/forbidden");
  }

  if ((res.creator !== session?.user.id) || (res.status >= 30)) {
    return redirect("/raise/forbidden");
  }

  return await ServerAuthValidate(<Component params={params} />);
}