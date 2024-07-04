"use client";
import {useRouter} from "next/navigation";
import {toast, Toaster} from "react-hot-toast";
import {GetTransactionAction} from "./get-transaction-action";
import Button from "@/components/button";

type Props = {
  data: GetTransactionAction
  voucher?: string,
}

export default function(props: Props) {
  const router = useRouter();

  const goBack = () => {
    router.replace("/invitation", {scroll: false});
    toast.dismiss();
  };

  return (
    <div onClick={goBack} className="z-30 fixed top-0 left-0 flex items-center justify-center w-full h-screen bg-black/30 p-4">
      <div onClick={e => e.stopPropagation()} className="bg-white p-8 rounded flex flex-col items-center text-center gap-1">
        <h3 className="font-bold text-lg">Pembayaran Berhasil</h3>
        {!props.data?.voucherId && <p>Undangan <span className='text-sm font-bold text-teal-600'>{(props.data?.items as any).map((i: any) => i.referenceId).join(", ")}</span> telah diaktifkan.</p>}
        {props.voucher && <p>Undangan <span className='text-sm font-bold text-teal-600'>{props.voucher}</span> telah diaktifkan menggunakan voucher</p>}

        <Button className="disabled:bg-gray-300" onClick={goBack}>Oke</Button>
      </div>

      <Toaster />
    </div>
  );
}