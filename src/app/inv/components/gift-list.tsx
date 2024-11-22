"use client";

import { FullInvitation } from "../actions/get-full-invitation-action";
import { useContext } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { DeleteModalContext } from "../context/delete-modal-context";
import { GiftCard } from "./gift-card";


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

  return (
    <div className="w-full self-stretch relative animate-fadeIn">
      <Slider className="w-full" centerMode={true} slidesToShow={1} adaptiveHeight={true} autoplay={true} infinite={false}>
        {props.gift.map((gift, index) => (
          <GiftCard gift={gift} key={index} edit={props.edit} bg={props.bg} fg={props.fg} loading={loading} onClick={onClick} />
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