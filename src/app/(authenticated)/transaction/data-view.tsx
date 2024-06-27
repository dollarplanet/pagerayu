"use client";
import {indonesianFormatShort} from "@/helpers/date-formatter";
import {money} from "@/helpers/utils";
import getTransactionDataAction, {GetTransactionAction} from "./get-transaction-data-action";
import {useInView} from "framer-motion";
import {useState, useRef, useEffect} from "react";
import {EmptyData} from "@/components/empty-data";
import {BiChevronDown, BiHelpCircle, BiSolidCreditCardAlt} from "react-icons/bi";
import {DataFallback} from "./fallback";
import Input from "@/components/input";
import Button from "@/components/button";
import dynamic from "next/dynamic";
import Link from "next/link";

const HourCountdown = dynamic(() => import("@/components/hour-countdown"));

export default function(props: GetTransactionAction & {query?: string}) {
  const [data, setData] = useState(props.success ?? []);
  const [isDone, setIsDone] = useState(props.done ?? true);
  const loading = useRef(false);
  const cursor = useRef(props.cursor ?? 0);

  const ref = useRef(null);
  const loaderShowed = useInView(ref);

  async function getData() {
    if(loading.current) return;
    loading.current = true;
    const res = await getTransactionDataAction({
      cursor: cursor.current,
      query: props.query,
    });

    cursor.current = res.cursor ?? 0;
    loading.current = false;
    setIsDone(res.done ?? true);
    setData(prev => {
      return [...prev, ...(res.success ?? [])];
    });
  }

  useEffect(() => {
    if(loaderShowed && !loading.current) {
      getData();
    }
  }, [loaderShowed]);

  return (
    <div className="flex flex-col gap-4 items-stretch mt-2">
      {props.pending && <div>
        <p className="my-4">
          Anda memiliki 1 transaksi tertunda, transaksi akan dibatalkan otomatis jika waktu habis atau anda membuat transaksi lainnya.
        </p>
        <h2 className="text-lg font-bold">
          Transaksi tertunda
        </h2>
        <div className="border border-gray-600 max-w-md rounded p-8 mt-4">
          <Link prefetch={false} href={props.pending?.url ?? "/"} className="max-w-md">
            <div className="rounded-full h-2 w-full mb-8 bg-gradient-to-r from-teal-600 via-sky-400 to-teal-600 bg-bottom bg-[length:30px_5px] bg-repeat-x" />
            <h2 className='text-lg font-bold'>
              {props.pending?.externalId}
            </h2>
            <p>{money(props.pending?.price ?? 0)}</p>
            <p className="text-blue-600 mt-4 font-medium text-xs">Bayar Sebelum</p>
            <p>{indonesianFormatShort(props.pending?.expiredAt as any)}</p>
            <p className='mt-4 font-medium text-xs'>Waktu Tersisa</p>
            <HourCountdown expiryTimestamp={new Date((props.pending?.expiredAt ?? 0))} />
            <div className="flex mt-4 text-sm text-blue-600 items-center gap-2">
              <BiHelpCircle />
              <p>Klik kartu ini untuk membayar</p>
            </div>
          </Link>
        </div>
      </div>}

      <div>
        <h2 className="text-lg font-bold">
          Riwayat Transaksi
        </h2>

        <form action='/in/transaction' className='flex gap-4 max-w-md mb-4 mt-4'>
          <Input outClass='flex-1' type='text' name='query' placeholder={props.query ? props.query : 'Cari Transaksi'} />
          <Button type="submit">
            Cari
          </Button>
        </form>

        {(props.success?.length === 0) && <div className="flex flex-col items-center gap-12">
          <EmptyData />
          <Link prefetch={false} href="/in/checkout">
            <Button className='flex gap-2 items-center'>
              <BiSolidCreditCardAlt />
              Bayar Undangan
            </Button>
          </Link>
        </div>}

        <div>
          <section className='mt-4 flex flex-col gap-2'>
            {data.map(val => (
              <div key={val.id}>
                <input className="accordion-input" type="radio" name="accordion-1" id={`tab-${val.id}`} />
                <label htmlFor={`tab-${val.id}`} className="flex flex-col items-start w-full">
                  <h3 className="font-bold">
                    {val.externalId}
                  </h3>
                  <p className="text-xs font-bold text-gray-600">{indonesianFormatShort(val.paidAt as any)}</p>
                  <p>{money(val.price ?? 0)}</p>
                </label>
                <BiChevronDown className="accordion-icon" />
                <div className="accordion-panel max-w-lg relative">
                  <div className="z-10 rotate-45 opacity-30 rounded absolute top-6 left-32 p-2 border border-green-400">
                    <p className="text-xl text-green-400 font-bold">LUNAS</p>
                  </div>
                  <div className="flex justify-between">
                    <div className="mt-4 flex flex-col gap-0 text-start items-start">
                      <p className="text-xs">Metode</p>
                      <h3 className="text-xs font-bold">{val.channel}</h3>
                    </div>
                    <div className="mt-4 flex flex-col gap-0 text-end items-end">
                      <p className="text-xs">Tanggal</p>
                      <h3 className="text-xs font-bold">{indonesianFormatShort(val.paidAt as any)}</h3>
                    </div>
                  </div>
                  <div className="mb-4 text-xs flex flex-col mt-4 gap-0 text-start items-start">
                    <p className='font-bold'>Undangan :</p>
                    <div className="flex flex-col mt-3 w-full items-stretch">
                      {(val.items as any[])?.map((item) => (
                        <div key={item.name} className="justify-between flex">
                          <span className='flex-1'>{item.name}</span>
                          <span>{money(item.price ?? 0)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <hr className="mt-2" />
              </div>
            ))}
          </section>
        </div>

        <div className='w-full'>
          {!isDone && <div ref={ref} className="w-full">
            <DataFallback />
          </div>}
        </div>
      </div>
    </div>
  );
}