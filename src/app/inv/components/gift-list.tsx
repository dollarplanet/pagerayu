"use client";

import Image from "next/image";
import { FullInvitation } from "../actions/get-full-invitation-action";
import { IconButton } from "@/components/icon-button";
import { BiTrash } from "react-icons/bi";
import { useContext } from "react";
import { toast } from "react-hot-toast";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { DeleteModalContext } from "../context/delete-modal-context";


type Props = {
  gift: Pick<FullInvitation, "gift">["gift"],
  edit?: boolean,
  bg?: string,
  fg?: string,
}

export function GiftList(props: Props) {
  const { openModal, loading } = useContext(DeleteModalContext)!;

  const onClick = async (id: number) => {
    if (!props.edit) return;

    openModal({
      itemId: id,
      url: "",
      deleteType: "gift",
    });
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
          <div key={index} className={`px-2 pb-4 ${props.fg ?? "text-black"}`}>
            <div onDoubleClick={() => onCopy(gift.accountNumber ?? "")} className={`cursor-pointer flex flex-col shadow-lg items-center gap-4 rounded-xl w-full overflow-clip ${props.bg ?? "bg-gray-200"} relative h-full`}>
              <div className="w-full h-8 relative opacity-30">
                <Image className="w-full object-cover bg-bottom blur" fill alt="payment" width={0} height={0} src={gift.payment.logo!} />
              </div>
              {props.edit && <IconButton disabled={loading} onClick={() => onClick(gift.id)} className="absolute disabled:!bg-gray-400 right-0 top-0 !bg-red-600 !rounded-full !text-white">
                <BiTrash />
              </IconButton>}
              <p className="font-bold break-all text-start px-4">{gift.accountNumber}</p>
              <div className="flex gap-2 w-full items-center px-4 pb-4">
                <Image className="w-auto h-auto max-w-16" alt="payment" width={0} height={0} src={gift.payment.logo!} />
                <div className="text-start flex-1 w-full h-full">
                  <p className="text-sm h-3"><span className="font-bold text-xs">a/n </span>{gift.accountName}</p>
                  <p>{gift.payment.name}</p>
                </div>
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