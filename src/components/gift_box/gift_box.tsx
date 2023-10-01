import Image from "next/image";
import {motion} from "framer-motion";
import {swipeLeftProp} from "@/components/animation_props";
import {Gift} from "@/models/gifts";

type Props = {
  data: Gift
};

export default function GiftBox(props: Props) {
  return (
    <motion.div {...swipeLeftProp}>
      <div className="w-full">
        <div className="w-full flex items-center">
          <Image width={200} height={200} alt="image" className="h-16 max-w-min" src={props.data.pembayaran?.value?.logo ?? ""} />
          <div className="grow ml-4">
            <p className="font-bold text-xl">{props.data.pembayaran?.value?.name}</p>
            <p className="text-gray-500 overflow-clip text-ellipsis line-clamp-1">{props.data.nomor.value}</p>
            <p className="text-gray-500 overflow-clip text-sm font-bold text-ellipsis line-clamp-1">a/n {props.data.atasNama.value}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
