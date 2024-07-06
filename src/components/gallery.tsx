import Image from "next/image";
import {PhotoAlbum, type RenderPhotoProps} from "react-photo-album";

function NextImage({
  photo,
  imageProps: {alt, title, sizes, className, onClick},
  wrapperStyle,
}: RenderPhotoProps) {
  return (
    <div style={{...wrapperStyle, position: "relative"}}>
      <Image
        fill
        src={photo}
        placeholder={"blurDataURL" in photo ? "blur" : undefined}
        {...{alt, title, sizes, className, onClick}}
      />
    </div>
  );
}

type Props = {
  data: {
    src: string;
    width: number;
    height: number;
  }[]
}

export default function Gallery(props: Props) {
  let columns = 2;
  if(props.data.length == 1) {
    columns = 1;
  }
  return (
    <PhotoAlbum columns={columns} layout="columns" photos={props.data} renderPhoto={NextImage as any} />
  );
}