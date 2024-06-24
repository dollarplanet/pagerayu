import PageTitle from '@/components/page-title';
import currentSession from '@/current-session';
import {redirect} from 'next/navigation';
import Link from 'next/link';
import IconButton from '@/components/icon-button';
import {BiCloudUpload, BiEnvelope, BiTrashAlt} from 'react-icons/bi';
import Badge from '@/components/badge';
import {EmptyData} from '@/components/empty-data';
import Button from '@/components/button';
import getTrashedAction from './get-trashed-action';
import {STATUS} from '@/helpers/status';
import {delay} from '@/helpers/utils';

export default async function() {
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  const data = await getTrashedAction(session);

  await delay(1000);

  return (
    <>
      <PageTitle>Tempat Sampah</PageTitle>

      {(data.length === 0) && <div className="flex flex-col items-center gap-12">
        <EmptyData />
        <Link prefetch={false} href="/in/invitation">
          <Button className='flex gap-2 items-center'>
            <BiEnvelope />
            Lihat Undangan
          </Button>
        </Link>
      </div>}

      <div className="flex flex-col items-stretch pb-16 gap-2">
        {data.map((val, index) => {
          const timeDiff = val.trashedAt!.getTime() + (86400000 * 7) - (new Date()).getTime();
          const dayLeft = Math.ceil(timeDiff / 86400000);

          return (
            <div key={val.url} className="rounded overflow-hidden shadow flex flex-col items-start md:items-center gap-2 md:flex-row py-3 px-4">
              <div className="flex flex-1 gap-2 items-center">
                <div className="flex flex-1 gap-2">
                  <Badge>{index + 1}</Badge>
                  <div>
                    <div className='flex mt-1.5 gap-2 items-center'>
                      <span className='font-bold'>{val.man} & {val.woman}</span>
                      {(((val.status == STATUS.WAITPAYMENT) && (dayLeft < 1)) || (val.status == STATUS.UNPAIDEXPIRED)) && <Badge className="bg-red-50 text-red-600 font-semibold">Kadaluarsa</Badge>}
                    </div>
                    <Link prefetch={false} target="_blank" href={`/from/${val.url}`}>
                      <p className="mt-1.5 text-xs">pagerayu.com/from/<span className='text-sm font-bold text-teal-600'>{val.url}</span></p>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="flex flex-row md:flex-col justify-between items-center md:justify-center md:items-end w-full md:w-auto">
                <div className="flex gap-1 max-h-10 items-stretch">
                  <Link prefetch={false} href="/in/checkout">
                    <IconButton className="text-red-600">
                      <BiTrashAlt />
                    </IconButton>
                  </Link>
                  <Link prefetch={false} href={`/in/trash/restore?url=${val.url}`}>
                    <IconButton className="text-blue-600">
                      <BiCloudUpload />
                    </IconButton>
                  </Link>
                </div>

                <p className='text-xs text-red-600'>Otomatis dihapus {dayLeft} hari lagi</p>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}