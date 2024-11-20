"use client";

import { gallery } from "@prisma/client";
import { deletePhotoAction } from "../actions/delete-photo-action";
import { toast } from "react-hot-toast";
import Image from "next/image";
import { useContext } from "react";
import { GalleryContext } from "../context/gallery-context";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

type Props = {
  data: gallery[],
  edit?: boolean,
}

export function Gallery(props: Props) {
  const { index, setIndex } = useContext(GalleryContext)!;

  const handleDelete = async (id: number) => {
    if (!props.edit) return;

    if (confirm("Apakah Anda yakin ingin menghapus foto ini?")) {
      const error = await deletePhotoAction(id);

      if (error) {
        toast.error(error);
      }
    }
  };

  const onClick = () => {
    if(!props.edit) return;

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
    </div>
  );
}