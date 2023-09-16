import {useState} from "react";

export default function useFloatingNavigator() {
  const [selectedNav, setSelected] = useState(0);

  function handlerBase(index: number) {
    return function() {
      setSelected(index);
    };
  }

  const handler1 = handlerBase(0);
  const handler2 = handlerBase(1);
  const handler3 = handlerBase(2);
  const handler4 = handlerBase(3);
  const handler5 = handlerBase(4);

  return {selectedNav, handler1, handler2, handler3, handler4, handler5};
}
