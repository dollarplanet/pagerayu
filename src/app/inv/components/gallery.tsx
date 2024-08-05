"use client";

import {gallery} from "@prisma/client";
import deletePhotoAction from "../actions/delete-photo-action";
import {toast} from "react-hot-toast";
import {ColumnsPhotoAlbum} from "react-photo-album";
import "react-photo-album/columns.css";
import IconButton from "@/components/icon-button";
import {BiTrash} from "react-icons/bi";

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
    <div className="w-full">
      <ColumnsPhotoAlbum columns={(props.data.length > 1) ? 2 : 1} photos={props.data.map(val => ({
        src: val.src,
        width: val.width,
        height: val.height
      }))} render={{
        extras: (_, {photo: {src}}) => {
          if (!props.edit) return null;

          return (
            <IconButton onClick={() => handleDelete(src)} className="absolute right-0 top-0 text-white rounded-full !bg-red-600 hover:!bg-red-500">
              <BiTrash />
            </IconButton>
          );
        }
      }} />

    </div>
  );
}