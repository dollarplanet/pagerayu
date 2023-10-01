import Image from "next/image";
import {motion} from "framer-motion";
import {swipeLeftProp} from "@/components/animation_props";
import {StoryStore, useStoryData as useStoryDataDI} from "@/states/story_state";
import {Kisah} from "@/models/kisah";

type Props = {
  storyData: Kisah,
  useStoryData?: () => StoryStore
};

export default function StoryBox({storyData, useStoryData = useStoryDataDI}: Props) {
  const {show, setState} = useStoryData();

  return (
    <motion.div {...swipeLeftProp}>
      <div onClick={function() {
        setState?.(storyData);
        show?.();
      }} className="w-full">
        <div className="w-full flex items-center">
          <div className="w-20 h-20 my-2 ml-2 min-w-max overflow-clip rounded-[50%] outline-2 outline-dashed outline-offset-2 outline-gray-500">
            <Image width={300} height={300} alt="image" className="object-cover h-20 w-20" src={storyData.forms?.foto?.value ?? ""} />
          </div>
          <div className="grow ml-4">
            <p className="font-bold text-xl">{storyData.forms?.judul?.value}</p>
            <p className="text-gray-500 overflow-clip text-ellipsis line-clamp-1">{storyData.forms?.deskripsi?.value}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
