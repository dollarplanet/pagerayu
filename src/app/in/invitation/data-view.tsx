"use client";

import getByCreatorAction, {GetByCreatorAction} from "./get-by-creator-action";
import {useInView} from "framer-motion";
import {useState, useRef, useEffect} from "react";
import Fallback from "./fallback";
import IconButton from "@/components/icon-button";
import {BiCart, BiCheckCircle, BiEdit, BiSolidDiscount, BiTrash} from "react-icons/bi";
import {STATUS} from "@/helpers/status";
import Link from "next/link";
import Badge from "@/components/badge";

type Props = {
  query?: string,
}

export default function(props: GetByCreatorAction & Props) {
  const [data, setData] = useState(props.data ?? []);
  const [isDone, setIsDone] = useState(props.done ?? true);

  const ref = useRef(null);
  const loaderShowed = useInView(ref);

  async function getData() {
    const res = await getByCreatorAction({
      cursor: props.cursor ?? 0,
      query: props.query,
    });

    setIsDone(res.done ?? true);
    setData(prev => {
      return [...prev, ...(res.data ?? [])];
    });
  }

  useEffect(() => {
    if(loaderShowed) {
      getData();
    }
  }, [loaderShowed]);

  return (
    <div className='flex flex-col w-full mt-4 gap-2 pb-16'>
      {data.map(function(value, index) {
        return (
          <div key={value.url} className="rounded overflow-hidden shadow flex flex-col items-start md:items-center gap-2 md:flex-row py-3 px-4">
            <div className='flex-1'>
              <div className='flex gap-2 items-center'>
                <Badge>{index + 1}</Badge>
                <span className='flex-1 font-bold'>{value.man} & {value.woman}</span>
              </div>
              <text className="text-sm">pagerayu.com/from/<span className='font-bold text-teal-600'>{value.url}</span></text>
            </div>


            <div className="flex gap-1 items-stretch">
              {(value.status == STATUS.UNPAID) && <Link href="/in/checkout">
                <IconButton className="text-red-600">
                  <BiCart />
                </IconButton>
              </Link>}
              {(value.status == STATUS.WAITPAYMENT) && <Link href="/in/transaction">
                <IconButton className="text-orange-600">
                  <BiSolidDiscount />
                </IconButton>
              </Link>}
              {(value.status == STATUS.PAID) && <IconButton className="text-green-600">
                <BiCheckCircle />
              </IconButton>}
              {(value.status == STATUS.PAID) && <Link href="/in/transaction">
                <IconButton>
                  <BiTrash />
                </IconButton>
              </Link>}
              {!(value.status == STATUS.TRASH) && <Link href={`/in/modify/${value.id}`}>
                <IconButton>
                  <BiEdit />
                </IconButton>
              </Link>}
            </div>
          </div>
        );
      })}

      <div className='w-full justify-center flex'>
        {!isDone && <div ref={ref}>
          <Fallback className="w-full mt-0" />
        </div>}
      </div>
    </div>
  );
}