"use client";

import { IconButton } from "@/components/icon-button";
import Image from "next/image";
import { BiTrash } from "react-icons/bi";
import { FullInvitation } from "../actions/get-full-invitation-action";
import { ArrayElement } from "@/helpers/utils";
import { toast } from "react-hot-toast";
import { useCallback, useEffect, useRef, useState } from "react";


type Props = {
  gift: ArrayElement<Pick<FullInvitation, "gift">["gift"]>;
  edit?: boolean;
  bg?: string;
  fg?: string;
  loading?: boolean;
  onClick: (account: number) => void;
}

export function GiftCard(props: Props) {
  const boxRef = useRef();
  const [boxSize, setBoxSize] = useState(0);

  useEffect(() => {
    const resizeObserver = new ResizeObserver((e) => {
      setBoxSize(e[0].contentBoxSize[0].inlineSize);
    });

    if (boxRef && boxRef.current) {
      resizeObserver.observe(boxRef.current);
    }
  }, [boxRef]);

  const onCopy = async (accountNumber: string) => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      toast.success("Nomor rekening disalin ke clipboard");
    } catch {
      toast.error("Gagal menyalin nomor rekening");
    }
  };

  const fontSize = useCallback(() => {
    const temp = Math.floor(boxSize / (props.gift.accountNumber ?? "").length * 1.4);
    return (temp > 24) ? 24 : temp;
  }, [boxSize]);

  return (
    <div className={`px-[8px] pb-4 ${props.fg ?? "text-black"}`}>
      <div onDoubleClick={() => onCopy(props.gift.accountNumber ?? "")} className={`cursor-pointer flex flex-col shadow-lg items-center rounded-xl w-full overflow-clip ${props.bg ?? "bg-gray-200"} relative h-full`}>
        <div ref={boxRef as any} className="w-full h-8 relative opacity-30">
          <Image className="w-full object-cover bg-bottom blur" fill alt="payment" width={0} height={0} src={props.gift.payment.logo!} />
        </div>
        {props.edit && <IconButton disabled={props.loading} onClick={() => props.onClick(props.gift.id)} className="absolute disabled:!bg-gray-400 right-0 top-0 !bg-red-600 !rounded-full !text-white">
          <BiTrash />
        </IconButton>}
        <p className="text-start self-start font-medium text-xs px-[16px]">Nomor Rekening</p>
        <p style={{ fontSize: fontSize() }} className="break-all self-start text-start px-[16px] pb-4">{props.gift.accountNumber}</p>
        <div className="flex gap-2 w-full items-center px-[16px] pb-4">
          <Image className="w-auto h-auto max-w-16" alt="payment" width={0} height={0} src={props.gift.payment.logo!} />
          <div className="text-start flex-1 w-full h-full">
            <p className="text-sm h-3"><span className="font-bold text-xs">a/n </span>{props.gift.accountName}</p>
            <p>{props.gift.payment.name}</p>
          </div>
        </div>
      </div>
    </div>
  );
}