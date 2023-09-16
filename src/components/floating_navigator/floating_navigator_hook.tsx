import {UseToggleReturn, useToggle} from "@/helpers/toggle_hook";
import Link from "next/link";
import {ReactNode} from "react";
import {BiSolidBookReader, BiSolidCalendarStar, BiSolidChat, BiSolidGift, BiSolidHeartCircle} from "react-icons/bi";

export default function useFloatingNavigator() {
  const state1 = useToggle();
  const state2 = useToggle();
  const state3 = useToggle();
  const state4 = useToggle();
  const state5 = useToggle();

  function scrollHandler(state: UseToggleReturn) {
    state1.disable();
    state2.disable();
    state3.disable();
    state4.disable();
    state5.disable();
    state.enable();
  }

  function handlerBase(state: UseToggleReturn) {
    return function() {
      scrollHandler(state);
    };
  }

  const handler1 = handlerBase(state1);
  const handler2 = handlerBase(state2);
  const handler3 = handlerBase(state3);
  const handler4 = handlerBase(state4);
  const handler5 = handlerBase(state5);

  type IconProps = {
    children: ReactNode,
    href: string,
    selected?: boolean,
  };

  function Icon(props2: IconProps) {
    return (
      <Link scroll={true} href={props2.href} >
        <div className={`md:-rotate-90 p-3 text-white text-2xl ${props2.selected ? "bg-emerald-700" : "bg-emerald-700/0"} rounded-full`}>
          {props2.children}
        </div>
      </Link>
    );
  }

  function FloatingNavigator() {
    return (
      <div className="absolute flex justify-center bottom-4 md:bottom-[120px] left-0 md:-left-[300px] md:rotate-90 w-full z-40">
        <div className="flex justify-center items-center px-4 py-1 bg-emerald-800 rounded-lg shadow-lg shadow-black/30">
          <Icon selected={state1.active} href="#section-1">
            <BiSolidHeartCircle />
          </Icon>
          <Icon selected={state2.active} href="#section-2">
            <BiSolidBookReader />
          </Icon>
          <Icon selected={state3.active} href="#section-3">
            <BiSolidCalendarStar />
          </Icon>
          <Icon selected={state4.active} href="#section-4">
            <BiSolidGift />
          </Icon>
          <Icon selected={state5.active} href="#section-5">
            <BiSolidChat />
          </Icon>
        </div>
      </div>
    );
  }

  return {FloatingNavigator, handler1, handler2, handler3, handler4, handler5};
}
