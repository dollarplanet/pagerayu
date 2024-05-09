import dynamic from 'next/dynamic';

const Component = dynamic(() => import("./client"));

export default async function() {
  return <Component />;
}