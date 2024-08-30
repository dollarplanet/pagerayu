"use client";

import {gallery} from "@prisma/client";
import deletePhotoAction from "../actions/delete-photo-action";
import {toast} from "react-hot-toast";
import {Carousel} from 'react-responsive-3d-carousel';
import Image from "next/image";

type Props = {
  data: gallery[],
  edit?: boolean,
}

export default function Gallery(props: Props) {
  const handleDelete = async (src: string) => {
    if(confirm("Apakah Anda yakin ingin menghapus foto ini?")) {
      const error = await deletePhotoAction(src);

      if(error) {
        toast.error(error);
      }
    }
  };

  return (
    <div className="w-full h-full animate-fadeIn pb-16 pt-8">
      <Carousel onClickCenteredItem={(index) => props.edit && handleDelete(props.data[index].src)} transitionTime={2000} pauseOnHover={true} autoPlay={!props.edit} height="100%" showArrows={props.edit} selectable={false} showIndicators={false} showStatus={false}>
        {props.data.map((image, index) => (
          <div className="w-full h-full relative">
            {props.edit && <p className="absolute top-16 z-50 right-2 text-white text-xs px-4 py-1 bg-red-700/50">
              Klik gambar untuk menghapus
            </p>}
            <Image key={index} onDragStart={e => e.preventDefault()} width={0} height={0} className="object-cover w-full h-full z-[5000]" src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + image.src} alt={`example-image-${index}`} />
          </div>
        ))}
      </Carousel>
    </div>
  );
}