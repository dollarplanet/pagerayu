import {UIEventHandler, createRef, useState} from "react";

export default function useScrollHint() {
  const scrollRef = createRef<HTMLDivElement>();
  const [scrollHintShowed, setShow] = useState(true);

  const handleScroll: UIEventHandler = function() {
    if ((scrollRef.current?.getBoundingClientRect().y ?? 0) > 0) {
      setShow(false);
    }
  };

  return {handleScroll, scrollHintShowed, scrollRef};
}
