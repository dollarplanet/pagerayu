"use client";

import getByCreatorAction, {GetByCreatorAction} from "./get-by-creator-action";
import {useInView} from "framer-motion";
import {useState, useRef, useEffect} from "react";
import Fallback from "./fallback";
import IconButton from "@/components/icon-button";
import {BiAddToQueue, BiCart, BiCheckCircle, BiEdit, BiSolidDiscount, BiTrash} from "react-icons/bi";
import {STATUS} from "@/helpers/status";
import Link from "next/link";
import Badge from "@/components/badge";
import {EmptyData} from "@/components/empty-data";
import Button from "@/components/button";
import {dateOnlyFormatted} from "@/helpers/date-formatter";

type Props = {
  query?: string,
}

export default function(props: GetByCreatorAction & Props) {
  const [data, setData] = useState(props.data ?? []);
  const [isDone, setIsDone] = useState(props.done ?? true);
  const cursor = useRef(props.cursor ?? 0);
  const loading = useRef(false);

  const ref = useRef(null);
  const loaderShowed = useInView(ref);

  async function getData() {
    if(loading.current) return;
    loading.current = true;
    const res = await getByCreatorAction({
      cursor: cursor.current,
      query: props.query,
    });

    cursor.current = res.cursor ?? 0;
    setIsDone(res.done ?? true);
    setData(prev => {
      return [...prev, ...(res.data ?? [])];
    });
    loading.current = false;
  }

  useEffect(() => {
    if(loaderShowed && !loading.current) {
      getData();
    }
  }, [loaderShowed]);

  return (
    <div className='flex flex-col w-full gap-2 pb-16'>
      {(data.length === 0) && <div className="flex flex-col items-center gap-12">
        <EmptyData />
        <Link prefetch={false} href="/katalog">
          <Button className='flex gap-2 items-center'>
            <BiAddToQueue />
            Buat Undangan
          </Button>
        </Link>
      </div>}

      {data.map(function(value, index) {
        const timeDiff = value.expiredAt.getTime() - (new Date()).getTime();
        const dayLeft = Math.ceil(timeDiff / 86400000);
        const sameDay = value.expiredAt.getDate() == ((new Date()).getDate());

        const sameDayAdded = (new Date(value.expiredAt.getTime() + (86400000 * 30))).getDate() == (new Date()).getDate();

        let color = "text-orange-600";

        switch(value.status) {
          case STATUS.WAITPAYMENT:
            color = "text-orange-600";
            break;
          case STATUS.UNPAID:
            color = "text-red-600";
            break;
          case STATUS.UNPAIDEXPIRED:
            color = "text-red-600";
            break;
          case STATUS.PAID:
            color = "text-green-600";
            break;
        }

        return (
          <div key={value.url} className="rounded overflow-hidden shadow flex flex-col items-start md:items-center gap-4 md:flex-row py-3 px-4">
            <div className="flex flex-1 gap-2">
              <Badge>{index + 1}</Badge>
              <div>
                <div className='flex mt-1.5 gap-2 items-center'>
                  <span className='font-bold'>{value.man} & {value.woman}</span>
                  {(((value.status == STATUS.WAITPAYMENT) && (dayLeft < 1)) || (value.status == STATUS.UNPAIDEXPIRED)) && <Badge className="bg-red-50 text-red-600 font-semibold">Kadaluarsa</Badge>}
                </div>
                <Link target="_blank" href={`/from/${value.url}`}>
                  <p className="mt-1.5 text-xs">pagerayu.com/from/<span className='text-sm font-bold text-teal-600'>{value.url}</span></p>
                </Link>
              </div>
            </div>

            <div className="flex flex-row md:flex-col justify-between items-center md:justify-center md:items-end w-full md:w-auto">
              <div className="flex gap-1 max-h-10 items-stretch">
                {(value.status == STATUS.UNPAID) && <Link prefetch={false} href="/in/checkout">
                  <IconButton className="text-red-600">
                    <BiCart />
                  </IconButton>
                </Link>}
                {(value.status == STATUS.UNPAIDEXPIRED) && <Link prefetch={false} href="/in/checkout">
                  <IconButton className="text-red-600">
                    <BiCart />
                  </IconButton>
                </Link>}
                {(value.status == STATUS.WAITPAYMENT) && <Link prefetch={false} href="/in/transaction">
                  <IconButton className="text-orange-600">
                    <BiSolidDiscount />
                  </IconButton>
                </Link>}
                {(value.status == STATUS.PAID) && <IconButton className="text-green-600">
                  <BiCheckCircle />
                </IconButton>}
                {(value.status == STATUS.PAID) && <Link prefetch={false} href="/in/transaction">
                  <IconButton>
                    <BiTrash />
                  </IconButton>
                </Link>}
                {!(value.status == STATUS.TRASH) && <Link prefetch={false} href={`/in/modify/${value.id}`}>
                  <IconButton>
                    <BiEdit />
                  </IconButton>
                </Link>}
              </div>

              <div className={`text-xs ${color}`}>
                {(value.status != STATUS.PAID) && (timeDiff < 0) && (timeDiff >= (86400000 * -28)) && <p>Otomatis dihapus {dayLeft + 30} hari lagi</p>}
                {(value.status != STATUS.PAID) && (!sameDayAdded) && (timeDiff < (86400000 * -28)) && (timeDiff >= (86400000 * -30)) && <p>Otomatis dihapus besok</p>}
                {(value.status != STATUS.PAID) && (timeDiff < (86400000 * -29)) && <p>Otomatis dihapus hari ini</p>}
                {(value.status != STATUS.PAID) && (sameDay) && (timeDiff > 0) && (timeDiff < 86400000) && <p>Akan kadaluarsa hari ini</p>}
                {(value.status != STATUS.PAID) && (!sameDay) && (timeDiff > 0) && (timeDiff < (86400000 * 2)) && <p>Akan kadaluarsa besok</p>}
                {(value.status != STATUS.PAID) && (timeDiff >= (86400000 * 2)) && <p>Kadaluarsa dalam {dayLeft} hari</p>}
                {(value.status == STATUS.PAID) && sameDay && (timeDiff < 86400000) && <p>Aktif sampai hari ini</p>}
                {(value.status == STATUS.PAID) && (!sameDay) && (timeDiff > 0) && (timeDiff < (86400000 * 2)) && <p>Aktif sampai besok</p>}
                {(value.status == STATUS.PAID) && (timeDiff >= (86400000 * 2)) && (timeDiff < (86400000 * 30)) && <p>Aktif sampai {dayLeft} hari kedepan</p>}
                {(value.status == STATUS.PAID) && (timeDiff >= (86400000 * 30)) && <p>Aktif sampai {dateOnlyFormatted(value.expiredAt.getTime())}</p>}
              </div>
            </div>
          </div>
        );
      })}

      <div className='w-full'>
        {!isDone && <div ref={ref} className="w-full">
          <Fallback />
        </div>}
      </div>
    </div>
  );
}