"use client";
import {Button} from "@/components/button";
import {useRouter} from "next/navigation";
import {toast} from "react-hot-toast";
import { useState } from "react";
import { cancelTransactionAction } from "../../cancel-transaction-action";

export function Modal() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const goBack = () => {
    if (!loading) {
      router.replace("/transaction", {scroll: false});
      toast.dismiss();
    }
  };

  const onCancel = async () => {
    try {
      toast.dismiss();
      setLoading(true);
      toast.loading("Membatalkan pembayaran...");
      await cancelTransactionAction();
      toast.dismiss();
      router.replace("/transaction", {scroll: false});
    } catch(error) {
      toast.dismiss();
      toast.error("Gagal membatalkan pembayaran");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div onClick={goBack} className="z-30 fixed top-0 left-0 flex items-center justify-center w-full h-view bg-black/30 p-4">    
      <div onClick={e => e.stopPropagation()} className="bg-white p-8 rounded flex flex-col items-center text-center gap-1">
        <h3 className="font-bold text-lg">Konfirmasi</h3>
        <p>Batalkan pembayaran?</p>
        <div className="flex gap-2 mt-4">
          <Button disabled={loading} onClick={goBack} className="!bg-gray-300 !hover:bg-gray-200 !text-black disabled:bg-gray-300">Batal</Button>
          <Button className="disabled:bg-gray-300" disabled={loading} onClick={onCancel}>Oke</Button>
        </div>
      </div>
    </div>
  );
}