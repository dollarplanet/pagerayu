"use client";

import ImageGallery from "react-image-gallery";
import {gallery} from "@prisma/client";
import Button from "@/components/button";
import {useRef} from "react";
import deletePhotoAction from "../actions/delete-photo-action";
import {toast} from "react-hot-toast";

type Props = {
  data: gallery[],
  edit?: boolean,
}

export default function Gallery(props: Props) {
  const index = useRef(0);
  
  const handleDelete = async () => {
    if(confirm("Apakah Anda yakin ingin menghapus foto ini?")) {
      const error = await deletePhotoAction(props.data[index.current].src);

      if(error) {
        toast.error(error);
      } else {
        index.current = 0;
      }
    }
  };

  return (
    <div className="w-full">
      <ImageGallery
        items={props.data.map(i => ({original: i.src, thumbnail: i.src}))}
        onSlide={(i) => index.current = i}
      />

      <Button onClick={handleDelete} className="mt-2 !bg-red-600 hover:!bg-red-500">Hapus Foto Ini</Button>
    </div>
  );
}