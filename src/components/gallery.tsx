import Image from "next/image";
import {motion} from "framer-motion";
import {swipeUpProp} from "@/components/animation_props";

type Props = {
  photos?: string[],
};

export default function Gallery(props: Props) {
  function elementMapper(isEven?: boolean) {
    return props.photos?.filter(function(v, i) {
      return isEven ? i % 2 === 0 : i % 2 !== 0;
    }).map(function(photo) {
      return (
          <Image key={photo} width={200} height={200} alt="image" src={photo} />
      );
    });
  }

  return (
    <motion.div {...swipeUpProp}>
      <div className="relative w-full mb-12">
        <div className="grid grid-cols-2 m-2 gap-2">
          <div className="flex flex-col gap-2">
            {elementMapper(true)}
          </div>
          <div className="flex flex-col gap-2">
            {elementMapper()}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
