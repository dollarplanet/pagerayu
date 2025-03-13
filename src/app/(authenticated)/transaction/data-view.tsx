"use client";
import { indonesianFormat } from "@/helpers/date-formatter";
import { money } from "@/helpers/utils";
import { GetTransactionAction, getTransactionDataAction } from "./get-transaction-data-action";
import { useState, useRef } from "react";
import { EmptyData } from "@/components/empty-data";
import { BiChevronDown, BiExit, BiSolidCreditCardAlt } from "react-icons/bi";
import { DataFallback } from "./fallback";
import { Input } from "@/components/input";
import { Button } from "@/components/button";
import Link from "next/link";
import { InView } from "react-intersection-observer";
import { HelperBox } from "@/components/helper-box";

export function DataView(props: GetTransactionAction & { query?: string }) {
  const [data, setData] = useState(props.success ?? []);
  const [isDone, setIsDone] = useState(props.done ?? true);
  const loading = useRef(false);
  const cursor = useRef(props.cursor ?? 0);

  async function getData() {
    if (loading.current) return;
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

  return (
    <div className="flex flex-col gap-4 items-stretch">
      <HelperBox>
        Riwayat transaksi undangan yang telah dibayar akan tampil di sini. Anda juga dapat melanjutkan transaksi yang tertunda jika tersedia.
      </HelperBox>

      {props.pending && <div className="flex flex-col gap-2 items-stretch">
        <Link prefetch={false} href={props.pending.url} className="rounded-xl max-w-lg p-2 bg-gradient-to-r from-yellow-300 via-yellow-200 to-orange-400">
          <div className="flex flex-col gap-0 bg-white/60 rounded-lg p-4">
            <h2 className="font-bold mb-2">Menunggu Pembayaran</h2>
            <p className="text-sm font-medium h-3">Order ID:</p>
            <p className="text-lg font-medium">{props.pending.orderId}</p>
            <div className="mb-4 text-xs flex flex-col mt-4 gap-0 text-start items-start">
              <p className='font-bold'>Undangan :</p>
              <div className="flex flex-col mt-3 w-full items-stretch">
                {props.pending.items.map((item) => (
                  <div key={item.name} className="justify-between flex">
                    <span className='flex-1'>{item.url}</span>
                    <span>{money(item.price ?? 0)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-blue-600 flex gap-2 text-sm">
              <p className="line-clamp-1">Klik untuk melihat detail pembayaran</p>
              <div className="animate-heartbeat">👆</div>
            </div>
          </div>
        </Link>

        <Link prefetch={false} href="/transaction/cancel" className="self-start">
          <Button className='flex gap-2 items-center !bg-red-600'>
            <BiExit />
            Batalkan Transaksi
          </Button>
        </Link>
      </div>}

      <div>
        <form action='/transaction' className='flex gap-4 max-w-md mb-4'>
          <Input outClass='flex-1' type='text' name='query' placeholder={props.query ? props.query : 'Cari Transaksi'} />
          <Button type="submit">
            Cari
          </Button>
        </form>

        {(props.success?.length === 0) && <div className="flex flex-col items-center gap-12">
          <EmptyData />
          <Link prefetch={false} href="/checkout">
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
                <label htmlFor={`tab-${val.id}`} className="flex flex-col items-start w-full cursor-pointer">
                  <h3 className="font-bold">
                    {val.orderId}
                  </h3>
                  <p className="text-xs font-bold text-gray-600">{indonesianFormat(val.createdAt)}</p>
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
                      <h3 className="text-xs font-bold">{val.method}</h3>
                    </div>
                    <div className="mt-4 flex flex-col gap-0 text-end items-end">
                      <p className="text-xs">Tanggal</p>
                      <h3 className="text-xs font-bold">{indonesianFormat(val.createdAt)}</h3>
                    </div>
                  </div>
                  <div className="mb-4 text-xs flex flex-col mt-4 gap-0 text-start items-start">
                    <p className='font-bold'>Undangan :</p>
                    <div className="flex flex-col mt-3 w-full items-stretch">
                      {val.items.map((item) => (
                        <div key={item.name} className="justify-between flex">
                          <span className='flex-1'>{item.url}</span>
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
          {!isDone && <InView className="w-full" onChange={inView => inView && !loading.current && getData()}>
            <DataFallback />
          </InView>}
        </div>
      </div>
    </div>
  );
}