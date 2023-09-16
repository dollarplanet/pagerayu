import {RefObject} from "react";
import {BiChevronsDown} from "react-icons/bi";

type Props = {
  show: boolean,
  scrollRef: RefObject<HTMLDivElement>,
};

export default function ScrollHint(props: Props) {
  if (!props.show) return null;

  return (
    <div className="absolute bottom-0 left-0 w-full z-40 flex flex-col items-center">
      <div ref={props.scrollRef} className="w-full text-white flex flex-col items-center justify-center py-4 bg-gradient-to-b from-transparent to-black/50">
        <div className="animate-bounce flex flex-col items-center justify-center mt-8">
          <p>Scroll Ke Bawah</p>
          <BiChevronsDown size={32} />
        </div>
      </div>
    </div>
  );
}
