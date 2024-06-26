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
import {useRouter, useSearchParams} from "next/navigation";

type Props = {
  query?: string,
}

export default function(props: GetByCreatorAction & Props) {
  const [data, setData] = useState(props.data ?? []);
  const [isDone, setIsDone] = useState(props.done ?? true);
  const cursor = useRef(props.cursor ?? 0);
  const loading = useRef(false);
  const searchParams = useSearchParams();
  const router = useRouter();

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
    if(searchParams.get("refresh") === "true") {
      setData([]);
      cursor.current = 0;
      setIsDone(false);
      getData();
      router.push("/in/invitation");
    }
  }, [searchParams]);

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

        const Action = () => {
          return (
            <div className="flex gap-1 items-stretch max-h-6">
              {(value.status == STATUS.UNPAID) && <Link prefetch={false} href="/in/checkout">
                <IconButton className="!max-h-6 !min-h-6 !text-red-600">
                  <BiCart />
                </IconButton>
              </Link>}
              {(value.status == STATUS.UNPAIDEXPIRED) && <Link prefetch={false} href="/in/checkout">
                <IconButton className="!max-h-6 !min-h-6 !text-red-600">
                  <BiCart />
                </IconButton>
              </Link>}
              {(value.status == STATUS.WAITPAYMENT) && <Link prefetch={false} href="/in/transaction">
                <IconButton className="!max-h-6 !min-h-6 !text-orange-600">
                  <BiSolidDiscount />
                </IconButton>
              </Link>}
              {(value.status == STATUS.PAID) && <IconButton className="!max-h-6 !min-h-6 !text-green-600">
                <BiCheckCircle />
              </IconButton>}
              <Link scroll={false} prefetch={false} href={`/in/invitation/remove?url=${value.url}`}>
                <IconButton className="!max-h-6 !min-h-6">
                  <BiTrash />
                </IconButton>
              </Link>
              {<Link prefetch={false} href={`/in/modify/${value.url}`}>
                <IconButton className="!max-h-6 !min-h-6">
                  <BiEdit />
                </IconButton>
              </Link>}
            </div>
          );
        };

        let badgeBg = "bg-white";
        switch(value.status) {
          case STATUS.WAITPAYMENT:
            badgeBg = "bg-orange-100";
            break;
          case STATUS.UNPAID:
            badgeBg = "bg-red-100";
            break;
          case STATUS.UNPAIDEXPIRED:
            badgeBg = "bg-red-100";
            break;
          case STATUS.PAID:
            badgeBg = "bg-green-100";
            break;
        }

        let decorationBg = "bg-white";
        switch(value.status) {
          case STATUS.WAITPAYMENT:
            decorationBg = "bg-orange-400";
            break;
          case STATUS.UNPAID:
            decorationBg = "bg-red-400";
            break;
          case STATUS.UNPAIDEXPIRED:
            decorationBg = "bg-red-400";
            break;
          case STATUS.PAID:
            decorationBg = "bg-green-400";
            break;
        }

        return (
          <div key={value.url} className="w-full">
            <input className="accordion-input" type="radio" name="accordion-1" id={`tab-${value.url}`} />
            <label htmlFor={`tab-${value.url}`} className="rounded overflow-hidden shadow flex py-3 px-4 gap-2">
              {/* INDEX */}
              {/* <Badge className={badgeBg}>{index + 1}</Badge> */}
              <div className={`w-[1px] md:w-0.5 h-auto rounded ${decorationBg}`}/>
              {/* CONTENT */}
              <div className="flex flex-col gap-1 flex-1">
                {/* UPPER */}
                <div className="flex flex-1 gap-2 justify-between items-center">
                  {/* UPPER LEFT */}
                  <div className='flex flex-1 gap-2 items-center'>
                    <span className='font-bold'>{value.man} & {value.woman}</span>
                    {(((value.status == STATUS.WAITPAYMENT) && (dayLeft < 1)) || (value.status == STATUS.UNPAIDEXPIRED)) && <Badge className="bg-red-50 text-red-600 font-semibold">Kadaluarsa</Badge>}
                  </div>
                  {/* UPPER RIGHT */}
                  <div className="hidden md:block">
                    {/* ACTION */}
                    <Action />
                  </div>
                </div>
                {/* FOOTER */}
                <div className="flex flex-col md:flex-row items-start md:items-end gap-1 justify-between">
                  <p className="text-xs">pagerayu.com/from/<span className='text-sm font-bold text-teal-600'>{value.url}</span></p>
                  <DaysRemainText status={value.status} expiredAt={value.expiredAt} />
                </div>
              </div>
            </label>

            {/* ACTION */}
            <div className={`accordion-panel w-full shadow rounded-b block md:hidden ${badgeBg}`}>
              <Action />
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