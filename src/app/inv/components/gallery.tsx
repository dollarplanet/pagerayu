"use client";

import Image from "next/image";
import {PhotoAlbum, type RenderPhotoProps} from "react-photo-album";
import IconButton from "@/components/icon-button";
import {BiTrash} from "react-icons/bi";
import deletePhotoAction from "@/app/inv/actions/delete-photo-action";
import {toast} from "react-hot-toast";

type Props = {
  data: {
    src: string;
    width: number;
    height: number;
  }[],
  edit?: boolean,
}

export default function Gallery(props: Props) {
  let columns = 1;
  if(props.data.length > 3) {
    columns = 2;
  }

  const NextImage = ({
    photo,
    imageProps: {alt, title, sizes, className, onClick},
    wrapperStyle,
  }: RenderPhotoProps) => {

    const handleDelete = async () => {
      if(confirm("Apakah Anda yakin ingin menghapus foto ini?")) {
        const error = await deletePhotoAction(photo.src);

        if(error) {
          toast.error(error);
        }
      }
    };

    return (
      <div style={{...wrapperStyle, position: "relative"}}>
        {props.edit && <IconButton onClick={handleDelete} className="absolute disabled:!bg-gray-400 right-0 top-0 !bg-red-600 !rounded-full !text-white !z-10">
          <BiTrash />
        </IconButton>}
        <Image
          fill
          src={photo}
          placeholder={"blurDataURL" in photo ? "blur" : "empty"}
          {...{alt, title, sizes, className, onClick}}
        />
      </div>
    );
  };

  return (
    <PhotoAlbum columns={columns} layout="columns" photos={props.data} renderPhoto={NextImage as any} />
  );
}