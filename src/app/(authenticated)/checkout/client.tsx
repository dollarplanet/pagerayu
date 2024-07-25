"use client";
import {useCallback, useState} from "react";
import {BiSolidCheckCircle, BiSolidPurchaseTag, BiAddToQueue, BiExit} from "react-icons/bi";
import {invitationCardDecoration, money} from "@/helpers/utils";
import checkoutAction from "./checkout-action";
import {EmptyData} from "@/components/empty-data";
import Button from "@/components/button";
import Badge from "@/components/badge";
import Link from "next/link";
import {STATUS} from "@/helpers/status";
import {GetUnpaid} from "./get-unpaid";
import Spinner from "@/components/spinner";

export function closeJokul() {
  document.getElementById("jokul_checkout_modal")!.style.display = "none";
}

type Props = {
  data: GetUnpaid;
  hasVoucher: boolean;
  usingVoucher?: boolean;
}

export default function(props: Props) {
  const [selected, setSelected] = useState<(string)[]>([]);
  const [loading, setLoading] = useState(false);
  const [useVoucher, setUseVoucher] = useState(props.usingVoucher ?? false);
  const [checkoutShowed, setCheckoutShowed] = useState(false);
  const [checkoutPage, setCheckoutPage] = useState(undefined as string | undefined);

  const totalPrice = useCallback(() => {
    let price = 0;
    const all = props.data.filter((val) => selected.includes(val.id.toString()));
    for(const item of(all ?? [])) {
      price += item.tag;
    }
    return price;
  }, [selected]);

  const select = useCallback((id: string) => {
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
    if(loading) return;
    setCheckoutShowed(true);
    setLoading(true);
    const temp = selected;
    if(useVoucher) {
      temp.push("VOUCHER");
    }

    const res = await checkoutAction(temp);
    setLoading(false);
    setCheckoutPage(res);
    setCheckoutShowed(true);

    if(!res) {
      setCheckoutShowed(false);
    }
  };

  const closeCheckout = () => {
    if (loading) return;
    setCheckoutShowed(false);
  };

  return (
    <>
      {checkoutShowed && <div onClick={closeCheckout} className="z-[200] fixed top-0 left-0 flex justify-center w-full h-screen bg-black/30 md:px-4">
        <div onClick={e => e.stopPropagation()} className="bg-white h-full w-full flex flex-col items-stretch max-w-md text-sm">
          {!loading && <iframe src={checkoutPage} className="w-full h-full relative" />}
          {!loading && <Button onClick={closeCheckout} className="!bg-red-600 hover:!bg-red-400 flex gap-2 justify-center items-center !rounded-none">
            Batalkan Transaksi
            <BiExit size="1.2rem" />
          </Button>}

          {loading && <Spinner className="!self-center !mt-8" />}
        </div>
      </div>}

      {props.hasVoucher && <div onClick={() => setUseVoucher(prev => !prev)} className="cursor-pointer mb-4 sticky z-[25] top-0 w-full p-4 bg-gradient-to-r from-yellow-300 via-yellow-200 to-orange-400">
        {useVoucher && <div className="right-2 rounded-full bg-white absolute top-2 text-green-600">
          <BiSolidCheckCircle size="2rem" />
        </div>}

        <div className="flex gap-2">
          <h2 className="font-bold text-lg">Voucher Undangan Gratis</h2>
          <div className="animate__animated animate__tada animate__slow animate__infinite">🎉</div>
        </div>
        <p className="text-xs italic">Klik untuk menggunakan voucher</p>
        <p className="hidden text-xs italic">Voucher ini akan digunakan untuk 1 undangan</p>
      </div>}

      <div className={`transition-all duration-700 ease-in-out ${(totalPrice() > 0) ? "mb-0" : "-mb-40"} z-50 w-full left-0 md:left-64 h-[75px] bg-teal-600 fixed bottom-0`}>
        <div className="flex items-center h-full px-8">
          <div className="flex flex-col items-stretch justify-center flex-1 h-full text-white">
            <p className="text-[0.5rem]">Total harga :</p>
            <p className='font-bold'>{money(totalPrice())}</p>
          </div>
          <div className="md:mr-64">
            <p className="text-[0.5rem] text-end mb-1 text-white">Maksimal 10</p>
            <Button onClick={onCheckout} disabled={loading} className="flex items-center gap-2 !bg-teal-700 ">
              {loading && <Spinner className="!max-h-4 !max-w-4" />}
              Bayar
              <Badge>{selected.length}</Badge>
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
          const timeDiff = val.expiredAt.getTime() - (new Date()).getTime();
          const dayLeft = Math.ceil(timeDiff / 86400000);

          const {decorationBg} = invitationCardDecoration(val.status);

          return (
            <div key={val.url} onClick={() => (val.status < 15) && select(val.id.toString())} className="cursor-pointer mx-4 rounded overflow-hidden shadow flex py-3 px-4 gap-2">
              {/* INDEX */}
              <div className="flex flex-col items-center justify-center">
                {selected.includes(val.id.toString()) && <BiSolidCheckCircle color="green" size="2rem" />}
              </div>
              <div className={`w-[1px] md:w-0.5 h-auto rounded ${decorationBg}`} />
              {/* CONTENT */}
              <div className="flex flex-col gap-1 flex-1">
                {/* UPPER */}
                <div className='flex flex-1 gap-2 items-center'>
                  <span className='font-bold'>{val.man} & {val.woman}</span>
                  {(((val.status == STATUS.WAITPAYMENT) && (dayLeft < 1)) || (val.status == STATUS.UNPAIDEXPIRED)) && <Badge className="bg-red-50 text-red-600 font-semibold">Kadaluarsa</Badge>}
                </div>
                {/* FOOTER */}
                <div className="flex flex-col md:flex-row items-start md:items-end gap-1 justify-between">
                  <p className="text-xs">pagerayu.com/inv/{val.url}/<span className='text-sm font-bold text-teal-600'>{val.url}</span></p>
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