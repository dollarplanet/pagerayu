import dynamic from 'next/dynamic';
import getByCreatorAction from './get-by-creator-action';

const Client = dynamic(() => import("./client"));

export default async function({searchParams}: {searchParams: any}) {
  const data = await getByCreatorAction({
    cursor: 0,
    query: searchParams.query,
  });

  if (data.error) {
    throw new Error();
  }

  return <Client {...data} query={searchParams.query}/>;
}