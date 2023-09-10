import {showStory, setStoryData} from "@/states/story_slice";
import {useDispatch} from "react-redux";
import Image from "next/image";
import {motion} from "framer-motion";
import {swipeLeftProp} from "@/components/animation_props";

type Props = {
  storyData: any
}

export default function StoryBox(props: Props) {
  const dispatch = useDispatch();

  return (
    <motion.div {...swipeLeftProp}>
      <div onClick={function() {
        dispatch(setStoryData(props.storyData));
        dispatch(showStory());
      }} className="w-full">
        <div className="w-full flex items-center">
          <div className="w-20 h-20 my-2 min-w-max overflow-clip rounded-[50%] outline-2 outline-dashed outline-offset-2 outline-gray-500">
            <Image width={300} height={300} alt="image" className="object-cover h-20 w-20" src={props.storyData.foto.value} />
          </div>
          <div className="grow ml-4">
            <p className="font-bold text-xl">{props.storyData.judul.value}</p>
            <p className="text-gray-500 overflow-clip text-ellipsis line-clamp-1">{props.storyData.deskripsi.value}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
