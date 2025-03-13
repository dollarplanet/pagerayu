"use client";
import { useCallback, useState } from "react";
import { BiSolidCheckCircle, BiSolidPurchaseTag, BiAddToQueue, BiInfoCircle } from "react-icons/bi";
import { invitationCardDecoration, money } from "@/helpers/utils";
import { checkoutAction } from "./checkout-action";
import { EmptyData } from "@/components/empty-data";
import { Button } from "@/components/button";
import { Badge } from "@/components/badge";
import Link from "next/link";
import { GetUnpaid } from "./get-unpaid";
import { Spinner } from "@/components/spinner";
import { voucherAction } from "./voucher-action";
import { toast } from "react-hot-toast";
import dayjs from "dayjs";
import { HelperBox } from "@/components/helper-box";

export function closeJokul() {
  document.getElementById("jokul_checkout_modal")!.style.display = "none";
}

type Props = {
  data: GetUnpaid;
  hasVoucher: boolean;
}

export function Client(props: Props) {
  const [selected, setSelected] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);

  const totalPrice = useCallback(() => {
    let price = 0;
    const all = props.data.filter((val) => selected.includes(val.id));
    for (const item of (all ?? [])) {
      price += item.tag;
    }
    return price;
  }, [selected]);

  const select = (id: number) => {
    setSelected((prev) => {
      if ((prev.length > 9) && !prev.includes(id)) {
        return prev;
      }

      if (prev.includes(id)) {
        return prev.filter((cur) => cur !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const onCheckout = async () => {
    try {
      if (loading) return;
      setLoading(true);

      const error = await checkoutAction(selected);

      if (error) {
        toast.error(error);
      }
    } finally {
      setLoading(false);
    }
  };

  const onVoucherCheckout = async () => {
    try {
      if (loading) return;
      setLoading(true);

      await voucherAction(selected[0]);
    } finally {
      setLoading(false);
    }
  };

  const checkoutType = useCallback(() => {
    if (selected.length === 1) {
      if (props.hasVoucher) {
        return "voucher";
      } else {
        return "normal";
      }
    } else if (selected.length > 1) {
      return "normal";
    } else {
      return "none";
    }
  }, [selected]);

  return (
    <>
      <div className="px-4 pb-4">
        <HelperBox>
          Bayar undangan anda disini. Pilih undangan yang ingin dibayar, kemudian klik tombol bayar. Anda juga dapat menggunakan voucher jika tersedia.
        </HelperBox>
      </div>

      {props.hasVoucher && <div className="mb-4 sticky z-[25] top-0 w-full p-4 bg-gradient-to-r from-green-300 via-green-200 to-teal-400">
        <div className="flex gap-2">
          <h2 className="font-bold text-lg">Voucher Undangan Gratis</h2>
          <div className="animate-heartbeat">🎉</div>
        </div>
        <div className="flex gap-2">
          <BiInfoCircle color="blue" />
          <p className="text-xs italic text-blue-700 font-semibold">Pilih satu undangan untuk menggunakan voucher</p>
        </div>
      </div>}

      <div className={`transition-all duration-700 ease-in-out ${(checkoutType() === "normal") ? "mb-0" : "-mb-40"} z-20 w-full left-0 md:left-64 h-[75px] bg-blue-600 fixed bottom-0`}>
        <div className="flex items-center h-full px-8">
          <div className="flex flex-col items-stretch justify-center flex-1 h-full text-white">
            <p className="text-[0.5rem]">Total harga :</p>
            {(selected.length > 0) && <p className='font-bold'>{money(totalPrice())}</p>}
          </div>
          <div className="md:mr-64">
            <p className="text-[0.5rem] text-end mb-1 text-white">Maksimal 10</p>
            <Button onClick={onCheckout} disabled={loading} className="flex items-center gap-2 !bg-cyan-600 ">
              {loading && <Spinner className="!max-h-4 !max-w-4" />}
              Bayar
              <Badge className="!bg-cyan-700 !text-white !font-black">{selected.length}</Badge>
            </Button>
          </div>
        </div>
      </div>

      <div className={`transition-all duration-700 ease-in-out ${(checkoutType() === "voucher") ? "mb-0" : "-mb-40"} z-20 w-full left-0 md:left-64 h-[75px] bg-gradient-to-r from-green-300 via-green-200 to-teal-400 fixed bottom-0`}>
        <div className="flex items-center justify-end h-full px-8">
          <p className="flex-1 font-black text-xl text-teal-700">GRATIS</p>
          <div className="md:mr-64">
            <Button onClick={onVoucherCheckout} disabled={loading} className="flex items-center gap-2 !bg-teal-700 ">
              {loading && <Spinner className="!max-h-4 !max-w-4" />}
              <p className="line-clamp-1">Ambil</p>
              <div className="animate-heartbeat text-lg">🎁</div>
            </Button>
          </div>
        </div>
      </div>

      {(props.data.length === 0) && <div className="flex flex-col items-center gap-12">
        <EmptyData />
        <Link prefetch={false} href="/katalog">
          <Button className='flex gap-2 items-center'>
            <BiAddToQueue />
            Buat Undangan
          </Button>
        </Link>
      </div>}

      <div className="flex flex-col items-stretch pb-16 gap-2">
        {props.data.map((val) => {
          const { decorationBg } = invitationCardDecoration(val.status);

          return (
            <div key={val.url} onClick={() => (val.status < 15) && select(val.id)} className={`relative cursor-pointer mx-4 rounded overflow-hidden  shadow shadow-black/30 flex py-3 px-4 gap-2 ${selected.includes(val.id) ? ((props.hasVoucher && (selected.length === 1)) ? "bg-green-100" : "bg-blue-100") : "bg-white"}`}>
              {/* INDEX */}
              {selected.includes(val.id) && <div className="absolute top-1 right-1 shadow shadow-black/50  bg-white rounded-full flex flex-col items-center justify-center">
                <BiSolidCheckCircle color={(props.hasVoucher && (selected.length === 1)) ? "green" : "blue"} size="2rem" />
              </div>}
              <div className={`w-[1px] md:w-0.5 h-auto rounded ${decorationBg}`} />
              {/* CONTENT */}
              <div className="flex flex-col gap-1 flex-1">
                {/* UPPER */}
                <div className='flex flex-1 gap-2 items-center'>
                  <span className='font-bold'>{val.man} & {val.woman}</span>
                  {(dayjs().isAfter(val.expiredAt)) && <Badge className="bg-red-50 text-red-600 font-semibold">Kadaluarsa</Badge>}
                </div>
                {/* FOOTER */}
                <div className="flex flex-col md:flex-row items-start md:items-end gap-1 justify-between">
                  <p className="text-xs">{process.env.NEXT_PUBLIC_HOSTNAME}/inv/{val.url}/<span className='text-sm font-bold text-teal-600'>{val.url}</span></p>
                  <div className="flex justify-start">
                    <BiSolidPurchaseTag color="orange" />
                    <p className="font-semibold text-[0.8rem]">{money(val.tag)}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}