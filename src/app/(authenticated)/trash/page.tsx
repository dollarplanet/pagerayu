import {currentSession} from '@/helpers/current-session';
import {redirect} from 'next/navigation';
import Link from 'next/link';
import {IconButton} from '@/components/icon-button';
import {BiCloudUpload, BiEnvelope, BiTrashAlt} from 'react-icons/bi';
import {Badge} from '@/components/badge';
import {EmptyData} from '@/components/empty-data';
import {Button} from '@/components/button';
import {getTrashedAction} from './get-trashed-action';
import {STATUS} from '@/helpers/status';
import {oneDay} from "@/helpers/utils";
import {isForbidden} from "@/helpers/is-forbidden";
import {Forbidden} from "@/components/forbidden";

export default async function Page() {
  const session = await currentSession();

  if(!session) {
    redirect("/");
  }

  if (await isForbidden(session.role, "TRASH_VIEW")) {
    return <Forbidden />;
  }

  const data = await getTrashedAction();

  return (
    <div className="p-4">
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
          const dateBegin = val.trashedAt!;
          const addedCompare = dateBegin.getTime() + (oneDay * 7);
          let added = dateBegin.getTime() + (oneDay * 7);
          
          const expiredAdded = val.expiredAt.getTime() + (oneDay * 7);
          if ((val.status < STATUS.PAID) && (addedCompare > expiredAdded)) {
            added = expiredAdded;
          }
          
          if ((val.status >= STATUS.PAID) && (addedCompare > val.expiredAt.getTime())) {
            added = val.expiredAt.getTime();
          }
          
          const timeDiff = added - (new Date()).getTime();
          const dayLeft = Math.ceil(timeDiff / oneDay);
          const sameDay = (new Date(added)).getDate() === ((new Date()).getDate());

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

          const DayRemains = () => {
            if(dayLeft > 1) {
              return <p>Otomatis dihapus {dayLeft} hari lagi</p>;
            } else if((dayLeft === 1) && (!sameDay)) {
              return <p>Otomatis dihapus besok</p>;
            } else {
              return <p>Otomatis dihapus hari ini</p>;
            }
          };

          return (
            <div key={val.url} className="w-full">
              <input className="accordion-input" type="radio" name="accordion-1" id={`tab-${val.url}`} />
              <label htmlFor={`tab-${val.url}`} className="rounded overflow-hidden shadow flex py-3 px-4 gap-2">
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
                      {(val.expiredAt < new Date()) && <Badge className="bg-red-50 text-red-600 font-semibold">Kadaluarsa</Badge>}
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
                      <DayRemains />
                    </div>
                  </div>
                </div>
              </label>

              {/* ACTION */}
              <div className={`accordion-panel w-full shadow rounded-b block md:hidden bg-blue-100`}>
                <Action />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}