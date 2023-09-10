import YouTube from "react-youtube";
import {motion} from "framer-motion";
import {swipeUpProp} from "@/components/animation_props";

type Props = {
  videoId: string
}

export default function YoutubePlayer(props: Props) {
  return (
    <motion.div {...swipeUpProp}>
      <YouTube
        className="p-2 w-full h-72"
        iframeClassName="w-full h-60"
        videoId={props.videoId} />
    </motion.div>
  );
}
