"use client";
import Button from "@/components/button";
import {useRouter} from "next/navigation";
import restoreAction from "./restore-action";
import {toast, Toaster} from "react-hot-toast";
import { useState } from "react";

type Props = {
  url: string
}

export default function(props: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const goBack = () => {
    if (!loading) {
      router.replace("/in/trash", {scroll: false});
      toast.dismiss();
    }
  };

  const onRestore = async () => {
    try {
      toast.dismiss();
      setLoading(true);
      toast.loading("Memulihkan undangan...");
      await restoreAction(props.url);
      toast.dismiss();
      router.replace("/in/trash", {scroll: false});
    } catch(error) {
      toast.dismiss();
      toast.error("Gagal memulihkan undangan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div onClick={goBack} className="z-10 fixed top-0 left-0 flex items-center justify-center w-full h-screen bg-black/30 p-4">    
      <div onClick={e => e.stopPropagation()} className="bg-white p-8 rounded flex flex-col items-center text-center gap-1">
        <h3 className="font-bold text-lg">Konfirmasi</h3>
        <p>Pulihkan undangan <span className="font-bold text-teal-600">{props.url}</span> dari tempat sampah?</p>
        <div className="flex gap-2 md:self-end mt-4">
          <Button disabled={loading} onClick={goBack} className="!bg-gray-300 !hover:bg-gray-200 !text-black disabled:bg-gray-300">Batal</Button>
          <Button className="disabled:bg-gray-300" disabled={loading} onClick={onRestore}>Oke</Button>
        </div>
      </div>

      <Toaster />
    </div>
  );
}