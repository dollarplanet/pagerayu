import dynamic from 'next/dynamic';

const Client = dynamic(() => import("./client"));

export default async function() {
  return <Client />;
}