"use client";

import Image from "next/image";
import {FullInvitation} from "../actions/get-full-invitation-action";
import IconButton from "@/components/icon-button";
import {BiTrash} from "react-icons/bi";
import {useState} from "react";
import deleteGiftAction from "../actions/delete-gift-action";
import {toast} from "react-hot-toast";

type Props = {
  gift: Pick<FullInvitation, "gift">["gift"],
  edit?: boolean,
  url: string,
}

export default function(props: Props) {
  const [loading, setLoading] = useState(false);

  const onClick = async (id: number) => {
    if (!confirm("Apakah Anda yakin ingin menghapus item ini?")) return;

    setLoading(true);
    const error = await deleteGiftAction(id);

    if(error) {
      toast.error(error);
    }

    setLoading(false);
  };

  return (
    <div className="flex flex-col gap-2 items-stretch">
      {props.gift.map((gift, index) => (
        <div key={index} className="flex items-center gap-4 rounded w-full p-2 bg-gray-200 relative">
          {props.edit && <IconButton disabled={loading} onClick={() => onClick(gift.id)} className="absolute disabled:!bg-gray-400 -right-2 top-0 !bg-red-600 !rounded-full !text-white">
            <BiTrash />
          </IconButton>}

          <Image className="!w-24" alt="payment" width={0} height={0} src={gift.payment.logo!} />
          <div className="fex flex-col flex-1 items-start text-start">
            <p className="h-6">{gift.accountNumber}</p>
            <p className="text-sm"><span className="text-gray-600 font-bold text-xs">a/n </span>{gift.accountName}</p>
            <p className="text-xs font-black">{gift.payment.name}</p>
          </div>
        </div>
      ))}
    </div>
  );
}