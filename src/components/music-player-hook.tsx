import {useToggle} from "@/helpers/toggle-hook";
import ReactPlayer from "react-player";

type Props = {
  url?: string,
}

export default function useMusicPlayer() {
  const {active: playing, enable: play, toggle: togglePlayer} = useToggle();

  function MusicPlayer(props: Props) {
    return (
      <ReactPlayer url={props.url} loop={true} playing={playing} height={0} />
    );
  }

  return {MusicPlayer, play, togglePlayer, playing};
}
