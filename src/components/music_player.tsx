import {useState} from "react";
import {BiMusic} from "react-icons/bi";

type Props = {
  color: string,
}

export default function useMusicPlayer() {
  const [playing, setPlaying] = useState(true);

  function MusicPlayerControl(props: Props) {
    return (
      <div className="animate-pulse absolute top-3 right-3 md:right-[515px] z-40 p-2 rounded-full shadow-md shadow-black/50" style={{background: playing ? props.color : "white"}} onClick={function() {
        setPlaying(function(prev) {
          return !prev;
        });
      }}>
        <BiMusic size={24} color={playing ? "white" : "gray"} />
      </div>
    );
  }

  return {MusicPlayerControl, playing};
}
