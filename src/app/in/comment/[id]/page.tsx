import {ServerAuthValidate} from "@/components/server-auth-validate";
import dynamic from 'next/dynamic';

const Component = dynamic(() => import("./client"));

export default async function({params}: {params: any}) {
  return await ServerAuthValidate(<Component id={params.id} />);
}