"use client";

import { Avatar } from "@/components/avatar";
import { FullInvitation } from "../actions/get-full-invitation-action";
import { useState } from "react";
import { PiWhatsappLogoFill } from "react-icons/pi";
import { useRouter } from "next/navigation";
import { Button } from "@/components/button";

export function SellerAttribution(props: { data: FullInvitation }) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  return (
    <div className="absolute flex items-center justify-center w-full bottom-0 left-0 p-4 z-[10000000] animate-slideInBottom">
      <div className={`${isOpen ? "rounded-none" : "rounded-full"} bg-black/80 flex flex-col items-center text-white`}>
        <div onClick={() => setIsOpen(!isOpen)} className="flex w-full items-center gap-2 cursor-pointer px-4 py-2">
          {(props.data.user?.logo !== null) && (props.data.user?.logo !== "") && <Avatar alt="avatar" className="!w-7 !h-7 !ring-0" src={`${process.env.NEXT_PUBLIC_PHOTO_BASEURL}${props.data.user?.logo}`} />}
          <p className="text-sm font-bold">{props.data.user?.name}</p>
        </div>

        {isOpen && <div className="flex flex-col gap-2 items-start self-start text-start px-4 py-2">
          <hr className="w-16 border-white self-start mb-2" />
          <Button onClick={() => router.push(`https://wa.me/62${props.data.user?.phoneNumber}?text=Halo ${props.data.user?.name}, saya ingin membuat undangan digital.`, {scroll: false})} className="flex items-center gap-2 !bg-green-600 rounded-full px-4 py-1 pt-0">
            <PiWhatsappLogoFill size={28} className="animate-heartbeat"/>
            <div className="flex flex-col items-start">
              <p className="font-medium">Buka Whatsapp</p>
              <p className="text-xs -mt-2">+62{props.data.user?.phoneNumber}</p>
            </div>
          </Button>
          <p className="text-xs self-start">
            {props.data.user?.address}
          </p>
        </div>}
      </div>
    </div>
  );
}