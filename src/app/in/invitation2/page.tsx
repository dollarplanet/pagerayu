import {Input} from '@/components/input';
import Button from '@/components/button';
import {Suspense} from 'react';
import {SkeletonRect} from '@/components/skeleton-rect';
import DataLoad from './data-load';

function Fallback() {
  return (
    <div className='flex flex-col gap-2 mt-4'>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(val => {
        return (
          <SkeletonRect key={val} className='h-[4em]' />
        );
      })}
    </div>
  );
}

export default async function({searchParams}: {searchParams: any}) {
  return (
    <>
      <div className='text-3xl font-bold mb-4'>Undangan Anda</div>
      <form action={'/in/invitation2'} className='flex gap-4 max-w-md'>
        <Input outClass='flex-1' type='text' name='query' placeholder={searchParams.query ? searchParams.query : 'Cari Undangan'} />
        <Button type="submit">
          Cari
        </Button>
      </form>

      <Suspense fallback={<Fallback />}>
        <DataLoad query={searchParams.query}/>
      </Suspense>
    </>
  );
}