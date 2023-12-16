import {useState} from "react";

export type UseToggleReturn = {
  active: boolean,
  toggle: () => void,
  disable: () => void,
  enable: () => void,
}

export function useToggle(init?: boolean): UseToggleReturn {
  const [active, setActive] = useState(init ?? false);

  function toggle() {
    setActive(function(val) {
      return !val;
    });
  }

  function disable() {
    setActive(false);
  }

  function enable() {
    setActive(true);
  }

  return {active, toggle, disable, enable};
}
