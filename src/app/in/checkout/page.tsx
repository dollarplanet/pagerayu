import dynamic from 'next/dynamic';
import {getUnpaid} from './get-unpaid-action';
import {redirect} from 'next/navigation';
import currentSession from '@/current-session';

const Client = dynamic(() => import("./client"));

export default async function() {
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  // get data
  const res = await getUnpaid(session.user.email!);

  return <Client data={res} />;
}