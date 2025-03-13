import Link from 'next/link';
import { IconButton } from '@/components/icon-button';
import { BiCloudUpload, BiEnvelope, BiTrashAlt } from 'react-icons/bi';
import { Badge } from '@/components/badge';
import { EmptyData } from '@/components/empty-data';
import { Button } from '@/components/button';
import { getTrashedAction } from './get-trashed-action';
import { DayRemains } from './day-remains';
import dayjs from 'dayjs';
import { HelperBox } from '@/components/helper-box';

export default async function Page() {
  const data = await getTrashedAction();

  return (
    <div className="p-4">
      <div className="pb-4">
        <HelperBox>
          Undangan yang telah dibuang ditampilkan di sini. Anda dapat membuang langsung atau memulihkan undangan di action menu, jika tidak, undangan akan dihapus secara otomatis.
        </HelperBox>
      </div>

      {(data.length === 0) && <div className="flex flex-col items-center gap-12">
        <EmptyData />
        <Link prefetch={false} href="/invitation">
          <Button className='flex gap-2 items-center'>
            <BiEnvelope />
            Lihat Undangan
          </Button>
        </Link>
      </div>}

      <div className="flex flex-col items-stretch pb-16 gap-2">
        {data.map((val) => {
          const Action = () => {
            return (
              <div className="flex gap-1 items-stretch max-h-6">
                <Link prefetch={false} href={`/trash/delete-forever?url=${val.url}`}>
                  <IconButton className="!max-h-6 !min-h-6 text-red-600">
                    <BiTrashAlt />
                  </IconButton>
                </Link>
                <Link scroll={false} prefetch={false} href={`/trash/restore?url=${val.url}`}>
                  <IconButton className="!max-h-6 !min-h-6 text-blue-600">
                    <BiCloudUpload />
                  </IconButton>
                </Link>
              </div>
            );
          };

          return (
            <div key={val.url} className="w-full shadow shadow-black/30 rounded overflow-clip">
              <input className="accordion-input peer" type="radio" name="accordion-1" id={`tab-${val.url}`} />
              <label htmlFor={`tab-${val.url}`} className="overflow-hidden flex py-3 px-4 gap-2">
                {/* INDEX */}
                {/* <Badge className={badgeBg}>{index + 1}</Badge> */}
                <div className={`w-[1px] md:w-0.5 h-auto rounded bg-blue-400`} />
                {/* CONTENT */}
                <div className="flex flex-col gap-1 flex-1">
                  {/* UPPER */}
                  <div className="flex flex-1 gap-2 justify-between items-center">
                    {/* UPPER LEFT */}
                    <div className='flex flex-1 gap-2 items-center'>
                      <span className='font-bold'>{val.man} & {val.woman}</span>
                      {dayjs().isAfter(val.expiredAt) && <Badge className="bg-red-50 text-red-600 font-semibold">Kadaluarsa</Badge>}
                    </div>
                    {/* UPPER RIGHT */}
                    <div className="hidden md:block">
                      {/* ACTION */}
                      <Action />
                    </div>
                  </div>
                  {/* FOOTER */}
                  <div className="flex flex-col md:flex-row items-start md:items-end gap-1 justify-between">
                    <p className="text-xs">{process.env.NEXT_PUBLIC_HOSTNAME}/inv/<span className='text-sm font-bold text-teal-600'>{val.url}</span></p>

                    <div className="text-xs text-blue-600">
                      <DayRemains expiredAt={val.expiredAt} status={val.status} trashedAt={val.trashedAt} />
                    </div>
                  </div>
                </div>
              </label>

              {/* ACTION */}
              <div className="peer-checked:hidden text-[0.5rem] bg-blue-500 text-white w-full px-4 md:hidden">
                Klik untuk membuka action menu
              </div>
              <div className={`accordion-panel w-full block md:hidden`}>
                <Action />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}