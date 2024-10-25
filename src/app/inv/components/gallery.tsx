"use client";

import {gallery} from "@prisma/client";
import {deletePhotoAction} from "../actions/delete-photo-action";
import {toast} from "react-hot-toast";
import {Carousel} from 'react-responsive-3d-carousel';
import Image from "next/image";
import {useContext} from "react";
import {GalleryContext} from "../context/gallery-context";

type Props = {
  data: gallery[],
  edit?: boolean,
}

export default function Gallery(props: Props) {
  const {index, setIndex} = useContext(GalleryContext)!;

  const handleDelete = async (id: number) => {
    if(confirm("Apakah Anda yakin ingin menghapus foto ini?")) {
      const error = await deletePhotoAction(id);

      if(error) {
        toast.error(error);
      }
    }
  };

  return (
    <div className="w-full h-full animate-fadeIn">
      <Carousel onChange={setIndex} startIndex={index} onClickCenteredItem={(index) => props.edit && handleDelete(props.data[index].id)} transitionTime={2000} interval={5000} pauseOnHover={false} autoPlay={!props.edit} height="100%" showArrows={props.edit} selectable={false} showIndicators={false} showStatus={false}>
        {props.data.map((image, index) => (
          <div key={index} className="w-full h-full relative bg-white">
            {props.edit && <div className="absolute h-full w-full flex items-start pt-32 justify-center top-0 z-50 right-2 text-white text-xs">
              <p className=" px-4 py-1 bg-red-700/50">Klik gambar untuk menghapus</p>
            </div>}
            <Image key={index} onDragStart={e => e.preventDefault()} width={0} height={0} className="object-cover w-full h-full z-[5000]" src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + image.src} alt={`example-image-${index}`} />
          </div>
        ))}
      </Carousel>
    </div>
  );
}