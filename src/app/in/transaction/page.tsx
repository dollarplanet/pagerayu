import dynamic from 'next/dynamic';
import getTransactionDataAction from './get-transaction-data-action';

const Client = dynamic(() => import("./client"), {ssr: false});

export default async function({searchParams}: {searchParams: any}) {
  const data = await getTransactionDataAction({
    cursor: 0,
    query: searchParams.query,
  });

  if (data.error) {
    throw new Error();
  }

  return <Client {...data} query={searchParams.query}/>;
}