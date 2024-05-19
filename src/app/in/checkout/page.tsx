import dynamic from 'next/dynamic';
import {auth} from "@/auth-config";
import {getUnpaid} from './get-unpaid-action';
import {redirect} from 'next/navigation';

const Client = dynamic(() => import("./client"));

export default async function() {
  const session = await auth();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  // get data
  const res = await getUnpaid(session.user.email!);

  return <Client data={res} />;
}