"use client";
import {useCallback, useRef, useState} from "react";
import {BiSolidCheckCircle, BiCircle, BiSolidPurchaseTag, BiAddToQueue} from "react-icons/bi";
import {money} from "@/helpers/utils";
import {GetUnpaid} from "./get-unpaid-action";
import checkoutAction from "./checkout-action";
import {useRouter} from "next/navigation";
import {EmptyData} from "@/components/empty-data";
import Button from "@/components/button";
import Badge from "@/components/badge";
import Link from "next/link";
import {STATUS} from "@/helpers/status";
import DaysRemainText from "@/components/days-remain-text";

export default function({data}: {data: GetUnpaid}) {
  const [selected, setSelected] = useState<(number)[]>([]);
  const router = useRouter();
  const loading = useRef(false);

  const totalPrice = useCallback(() => {
    let price = 0;
    const all = data.filter((val) => selected.includes(val.id));
    for(const item of(all ?? [])) {
      price += item.tag;
    }
    return price;
  }, [selected]);

  const select = useCallback((id: number) => {
    setSelected((prev) => {
      if((prev.length > 9) && !prev.includes(id)) {
        return prev;
      }

      if(prev.includes(id)) {
        return prev.filter((cur) => cur !== id);
      } else {
        return [...prev, id];
      }
    });
  }, []);

  const onCheckout = async () => {
    if(loading.current) return;
    loading.current = true;
    const res = await checkoutAction({invitations: selected});

    if(res) {
      router.push(res);
      router.refresh();
    }
  };

  return (
    <>
      <div className={`transition-all duration-700 ease-in-out ${(totalPrice() > 0) ? "mb-0" : "-mb-40"} z-50 w-full left-0 md:left-64 h-[75px] bg-teal-600 fixed bottom-0`}>
        <div className="flex items-center h-full px-8">
          <div className="flex flex-col items-stretch justify-center flex-1 h-full text-white">
            <p className="text-[0.5rem]">Total harga :</p>
            <p className='font-bold'>{money(totalPrice())}</p>
          </div>
          <div className="md:mr-64">
            <p className="text-[0.5rem] text-end mb-1 text-white">Maksimal 10</p>
            <Button onClick={onCheckout} className="flex items-center bg-gray-100/30 ">
              Bayar
              <Badge className="ml-2">{selected.length}</Badge>
            </Button>
          </div>
        </div>
      </div>

      {(data.length === 0) && <div className="flex flex-col items-center gap-12">
        <EmptyData />
        <Link prefetch={false} href="/katalog">
          <Button className='flex gap-2 items-center'>
            <BiAddToQueue />
            Buat Undangan
          </Button>
        </Link>
      </div>}

      <div className="flex flex-col items-stretch pb-16 gap-2">
        {data.map((val, index) => {
        const timeDiff = val.expiredAt.getTime() - (new Date()).getTime();
        const dayLeft = Math.ceil(timeDiff / 86400000);

          return (
            <div key={val.url} onClick={() => (val.status < 15) && select(val.id)} className="cursor-pointer rounded overflow-hidden shadow flex flex-col items-start md:items-center gap-2 md:flex-row py-3 px-4">
              <div className="flex flex-1 gap-2 items-center">
                {(selected.includes(val.id) ? <BiSolidCheckCircle color="green" size="2rem" /> : <BiCircle color="grey" size="2rem" />)}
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
                <div className="ml-10 md:ml-0 flex justify-start">
                  <BiSolidPurchaseTag color="orange" />
                  <p className="font-semibold text-[0.8rem]">{money(val.tag)}</p>
                </div>
                <DaysRemainText status={val.status} expiredAt={val.expiredAt}/>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}