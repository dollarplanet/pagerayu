"use client";

import { story } from "@prisma/client";
import Image from "next/image";
import { toast } from "react-hot-toast";
import { useContext } from "react";
import { StoryContext } from "../context/story-context";
import { DeleteModalContext } from "../context/delete-modal-context";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

type Props = {
  data: story[],
  edit?: boolean,
}

export function Story(props: Props) {
  const { index, setIndex } = useContext(StoryContext)!;
  const { openModal } = useContext(DeleteModalContext)!;

  const handleDelete = async (id: number) => {
    if (!props.edit) return;

    openModal({
      itemId: id,
      url: "",
      deleteType: "story",
    });
  };

  const onClick = () => {
    if (!props.edit) return;

    toast("Klik 2x untuk menghapus", {
      className: "!bg-black !text-white !p-0.5 !text-xs !z-[1000000]",
      duration: 1000,
    });
  };

  return (

    <div className="w-full relative" >
      <Slider pauseOnHover={false} afterChange={setIndex} initialSlide={index} centerMode={false} slidesToShow={1} adaptiveHeight={true} autoplay={true} infinite={true}>
        {props.data.map((image, index) => (
          <Image onClick={onClick} onDoubleClick={() => handleDelete(image.id)} key={index} onDragStart={e => e.preventDefault()} width={0} height={0} className="object-cover w-full h-view z-[5000]" src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + image.src} alt="image" />
        ))}
      </Slider>

      <div className="absolute bottom-20% left-0 pr-4">
        <div className="bg-white p-8 text-left font-medium leading-6">
          <p>{props.data[index]?.description}</p>
        </div>
      </div>
    </div>
  );
}