import {Input} from '@/components/input';
import {Button} from '@/components/button';
import {Suspense} from 'react';
import DataLoad from './data-load';
import {Fallback} from './fallback';
import {FloatingActionButton} from '@/components/floating-action-button';
import Link from 'next/link';
import {BiAddToQueue} from 'react-icons/bi';
import {currentSession} from '@/helpers/current-session';
import {redirect} from 'next/navigation';
import {isForbidden} from "@/helpers/is-forbidden";
import {Forbidden} from "@/components/forbidden";

export default async function Page({searchParams}: any) {
  const session = await currentSession();

  if(!session) {
    redirect("/");
  }

  if (await isForbidden(session.role, "INVITATION_VIEW")) {
    return <Forbidden />;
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

      <form action={'/invitation'} className='flex gap-4 max-w-md mb-4'>
        <Input outClass='flex-1' type='text' name='query' placeholder={(await searchParams).query ? (await searchParams).query : 'Cari Undangan'} />
        <Button type="submit">
          Cari
        </Button>
      </form>

      <Suspense fallback={<Fallback />}>
        <DataLoad query={(await searchParams).query}/>
      </Suspense>
    </div>
  );
}