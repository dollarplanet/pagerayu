import dynamic from 'next/dynamic';

const Client = dynamic(() => import("./client"));

export default async function({params}: {params: any}) {
  return <Client id={params.id} />;
}