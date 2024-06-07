import {redirect} from 'next/navigation';
import currentSession from '@/current-session';
import PageTitle from '@/components/page-title';
import {Suspense} from 'react';
import Fallback from './fallback';
import DataLoad from './data-load';

export default async function() {
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  return (
    <>
      <PageTitle>Bayar Undangan</PageTitle>

      <Suspense fallback={<Fallback />}>
        <DataLoad email={session.email}/>
      </Suspense>
    </>
  );
}