import { Input } from '@/components/input';
import { Button } from '@/components/button';
import { Suspense } from 'react';
import DataLoad from './data-load';
import { Fallback } from './fallback';
import { FloatingActionButton } from '@/components/floating-action-button';
import Link from 'next/link';
import { BiAddToQueue } from 'react-icons/bi';
import { HelperBox } from '@/components/helper-box';

export default async function Page({ searchParams }: any) {
  return (
    <div className="p-4">
      <Link prefetch={false} href="/katalog">
        <FloatingActionButton>
          <Button className='flex gap-2 items-center rounded-full !text-lg !px-8 !py-6 animate-heartbeat bg-gradient-to-r from-green-600 via-green-700 to-teal-800 shadow-xl shadow-black/25'>
            <BiAddToQueue />
            Buat Undangan
          </Button>
        </FloatingActionButton>
      </Link>

      <div className="pb-4">
        <HelperBox>
          Undangan yang telah dibuat ditampilkan di sini. Anda dapat mengedit, membuang, atau mengakses undangan melalui action menu. <span className="block md:hidden italic font-semibold">Klik undangan untuk menampilkan action menu.</span>
        </HelperBox>
      </div>

      <form action={'/invitation'} className='flex gap-4 max-w-md mb-4'>
        <Input outClass='flex-1' type='text' name='query' placeholder={(await searchParams).query ? (await searchParams).query : 'Cari Undangan'} />
        <Button type="submit">
          Cari
        </Button>
      </form>

      <Suspense fallback={<Fallback />}>
        <DataLoad query={(await searchParams).query} />
      </Suspense>
    </div>
  );
}