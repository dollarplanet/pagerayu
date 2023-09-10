import {UIEventHandler, createRef, useState} from "react";
import {BiChevronsDown} from "react-icons/bi";

export default function useScrollHint() {
  const scrollRef = createRef<HTMLDivElement>();
  const [show, setShow] = useState(true);

  const handleScroll: UIEventHandler = function() {
    if ((scrollRef.current?.getBoundingClientRect().y ?? 0) > 0) {
      setShow(false);
    }
  };

  function ScrollHint() {
    return (
      show && <div className="absolute bottom-0 left-0 w-full z-40 flex flex-col items-center">
        <div className="w-full text-white h-48 flex flex-col items-center justify-start bg-gradient-to-b from-transparent to-black/90 -mb-12" ref={scrollRef}>
          <div className="animate-bounce flex flex-col items-center justify-center mt-8">
            <p>Scroll Ke Bawah</p>
            <BiChevronsDown size={32} />
          </div>
        </div>
      </div>
    );
  }

  return {handleScroll, ScrollHint};
}
