import YouTube from "react-youtube";
import {motion} from "framer-motion";
import {swipeUpProp} from "@/components/animation-props";

type Props = {
  url?: string
}

export default function YoutubePlayer(props: Props) {
  const videoId = props.url?.split("=")[1];
  return (
    <motion.div className="w-full" {...swipeUpProp}>
      <YouTube
        className="p-2 w-full h-72"
        iframeClassName="w-full h-60"
        videoId={videoId} />
    </motion.div>
  );
}
