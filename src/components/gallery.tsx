import Image from "next/image";
import {motion} from "framer-motion";
import {swipeUpProp} from "@/components/animation-props";
import {GalleryPhoto} from "@/models/media";

type Props = {
  photos?: GalleryPhoto[],
};

export default function Gallery(props: Props) {
  function elementMapper(isEven?: boolean) {
    return props.photos?.filter(function(v, i) {
      return isEven ? i % 2 === 0 : i % 2 !== 0;
    }).map(function(photo) {
      return (
          <Image className="w-full" key={photo.path} width={200} height={200} alt="image" src={photo.source} />
      );
    });
  }

  return (
    <motion.div className="w-full" {...swipeUpProp}>
      <div className="relative w-full mb-12">
        <div className="grid grid-cols-2 m-2 gap-2">
          <div className="flex flex-col items-center gap-2">
            {elementMapper(true)}
          </div>
          <div className="flex flex-col items-center gap-2">
            {elementMapper()}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
