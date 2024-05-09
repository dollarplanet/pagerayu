import dynamic from 'next/dynamic';

const Component = dynamic(() => import("./client"));

export default async function({params}: {params: any}) {
  return <Component id={params.id} />;
}