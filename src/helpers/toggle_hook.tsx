import {useState} from "react";

export function useToggle(init?: boolean) {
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
