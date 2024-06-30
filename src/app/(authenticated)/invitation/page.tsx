import Input from '@/components/input';
import Button from '@/components/button';
import {Suspense} from 'react';
import DataLoad from './data-load';
import Fallback from './fallback';
import {FloatingActionButton} from '@/components/floating-action-button';
import Link from 'next/link';
import {BiAddToQueue} from 'react-icons/bi';
import PageTitle from '@/components/page-title';
import currentSession from '@/current-session';
import {redirect} from 'next/navigation';

export default async function({searchParams}: any) {
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  return (
    <div className="p-4">
      <Link prefetch={false} href="/katalog">
        <FloatingActionButton>
          <Button className='flex gap-2 items-center'>
            <BiAddToQueue />
            Buat Undangan
          </Button>
        </FloatingActionButton>
      </Link>

      <PageTitle className="!pb-0 !pt-12 md:!pt-0">Undangan Anda</PageTitle>
      <form action={'/invitation'} className='flex gap-4 max-w-md mb-4'>
        <Input outClass='flex-1' type='text' name='query' placeholder={searchParams.query ? searchParams.query : 'Cari Undangan'} />
        <Button type="submit">
          Cari
        </Button>
      </form>

      <Suspense fallback={<Fallback />}>
        <DataLoad query={searchParams.query} session={session}/>
      </Suspense>
    </div>
  );
}