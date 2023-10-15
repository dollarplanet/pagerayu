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
          <div className="grow ml-4">
            <p className="font-bold text-xl">{storyData.judul}</p>
            <p className="text-gray-500 overflow-clip text-ellipsis line-clamp-1">{storyData.deskripsi}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
