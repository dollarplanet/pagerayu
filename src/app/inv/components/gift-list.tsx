"use client";

import Image from "next/image";
import { FullInvitation } from "../actions/get-full-invitation-action";
import { IconButton } from "@/components/icon-button";
import { BiTrash } from "react-icons/bi";
import { useState } from "react";
import { deleteGiftAction } from "../actions/delete-gift-action";
import { toast } from "react-hot-toast";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


type Props = {
  gift: Pick<FullInvitation, "gift">["gift"],
  edit?: boolean,
  bg?: string,
  fg?: string,
}

export function GiftList(props: Props) {
  const [loading, setLoading] = useState(false);

  const onClick = async (id: number) => {
    if (!confirm("Apakah Anda yakin ingin menghapus item ini?")) return;

    setLoading(true);
    const error = await deleteGiftAction(id);

    if (error) {
      toast.error(error);
    }

    setLoading(false);
  };

  const onCopy = async (accountNumber: string) => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      toast.success("Nomor rekening disalin ke clipboard");
    } catch {
      toast.error("Gagal menyalin nomor rekening");
    }
  };

  return (
    <div className="w-full self-stretch relative animate-fadeIn">
      <Slider className="w-full" centerMode={true} slidesToShow={1} adaptiveHeight={true} autoplay={true} infinite={false}>
        {props.gift.map((gift, index) => (
          <div key={index} className="px-2 pb-4">
            <div onDoubleClick={() => onCopy(gift.accountNumber ?? "")} className={`cursor-pointer flex shadow-lg items-center gap-4 rounded-xl w-full p-2 ${props.bg ?? "bg-gray-200"} relative h-full`}>
              {props.edit && <IconButton disabled={loading} onClick={() => onClick(gift.id)} className="absolute disabled:!bg-gray-400 -right-2 top-0 !bg-red-600 !rounded-full !text-white">
                <BiTrash />
              </IconButton>}
              <Image className="self-start w-auto h-auto max-w-24" alt="payment" width={0} height={0} src={gift.payment.logo!} />
              <div className={`text-start flex-1 w-full h-full ${props.fg ?? "text-black"}`}>
                <p className="font-bold break-all">{gift.accountNumber}</p>
                <p className="text-xs"><span className="font-bold text-xs">a/n </span>{gift.accountName}</p>
                <p className="text-sm">{gift.payment.name}</p>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      <div className="w-full flex items-center justify-center pb-4">
        <div className={`text-center text-xs cursor-pointer shadow-lg gap-4 rounded-full px-4 py-1 ${props.bg ?? "bg-gray-200"} ${props.fg ?? "text-black"} relative`}>
          Klik 2x untuk menyalin nomor rekening
        </div>
      </div>
    </div>
  );
}