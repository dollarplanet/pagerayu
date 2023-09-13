import {useToggle} from "@/helpers/toggle_hook";
import {BiMusic} from "react-icons/bi";

type Props = {
  color: string,
}

export default function useMusicPlayer() {
  const {active: playing, enable: play, toggle: togglePlayer} = useToggle();

  function MusicPlayerControl(props: Props) {
    return (
      <div className="animate-pulse absolute top-3 right-3 md:right-[515px] z-40 p-2 rounded-full shadow-md shadow-black/50" style={{background: playing ? props.color : "white"}} onClick={function() {
        togglePlayer();
      }}>
        <BiMusic size={24} color={playing ? "white" : "gray"} />
      </div>
    );
  }

  return {MusicPlayerControl, playing, play};
}
