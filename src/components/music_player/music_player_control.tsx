import {BiMusic} from "react-icons/bi";

type Props = {
  color: string,
  onToggle?: () => void,
  playing: boolean,
}

export default function MusicPlayerControl(props: Props) {
  return (
    <div className="absolute justify-end top-0 left-0 w-full z-40 flex">
      <div className={"animate-pulse p-2 m-2 md:mr-[512px] rounded-full shadow-md shadow-black/50 " + (props.playing ? props.color : "bg-white")} onClick={function() {
        props.onToggle?.();
      }}>
        <BiMusic size={24} color={props.playing ? "white" : "gray"} />
      </div>
    </div>
  );
}
