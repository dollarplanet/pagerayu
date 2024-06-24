"use client";

import Button from "@/components/button";
import {useRouter} from "next/navigation";

type Props = {
  url: string
}

export default function(props: Props) {
  const router = useRouter();
  
  return (
    <div onClick={() => router.back()} className="z-10 fixed top-0 left-0 flex items-center justify-center w-full h-screen bg-black/30">
      <div onClick={e => e.stopPropagation()} className="bg-white p-8 rounded flex flex-col items-center gap-1">
        <h3 className="font-bold text-lg">Konfirmasi</h3>
        <p>Ambil undangan <span className="font-bold text-teal-600">{props.url}</span> dari tempat sampah?</p>
        <div className="flex gap-2 self-end mt-4">
          <Button onClick={() => router.back()} className="!bg-gray-300 !hover:bg-gray-200 !text-black">Batal</Button>
          <Button>Oke</Button>
        </div>
      </div>
    </div>
  );
}