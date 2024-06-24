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
import DaysRemainText from "@/components/days-remain-text";
import {usePathname} from "next/navigation";

type Props = {
  query?: string,
}

export default function(props: GetByCreatorAction & Props) {
  const [data, setData] = useState(props.data ?? []);
  const [isDone, setIsDone] = useState(props.done ?? true);
  const cursor = useRef(props.cursor ?? 0);
  const loading = useRef(false);
  const pathname = usePathname();
  const lastPathname = useRef("");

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

  useEffect(() => {
    if((pathname === "/in/invitation") && (lastPathname.current === "/in/invitation/remove")) {
      setData([]);
      cursor.current = 0;
      setIsDone(false);
      getData();
    }
    lastPathname.current = pathname;
  }, [pathname]);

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

        return (
          <div key={value.url} className="rounded overflow-hidden shadow flex flex-col items-start md:items-center gap-4 md:flex-row py-3 px-4">
            <div className="flex flex-1 gap-2">
              <Badge>{index + 1}</Badge>
              <div>
                <div className='flex mt-1.5 gap-2 items-center'>
                  <span className='font-bold'>{value.man} & {value.woman}</span>
                  {(((value.status == STATUS.WAITPAYMENT) && (dayLeft < 1)) || (value.status == STATUS.UNPAIDEXPIRED)) && <Badge className="bg-red-50 text-red-600 font-semibold">Kadaluarsa</Badge>}
                </div>
                <Link prefetch={false} target="_blank" href={`/from/${value.url}`}>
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
                <Link scroll={false} prefetch={false} href={`/in/invitation/remove?url=${value.url}`}>
                  <IconButton>
                    <BiTrash />
                  </IconButton>
                </Link>
                {<Link prefetch={false} href={`/in/modify/${value.url}`}>
                  <IconButton>
                    <BiEdit />
                  </IconButton>
                </Link>}
              </div>

              <DaysRemainText status={value.status} expiredAt={value.expiredAt} />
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