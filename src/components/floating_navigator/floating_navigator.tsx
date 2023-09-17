import {BiSolidBookReader, BiSolidCalendarStar, BiSolidChat, BiSolidGift, BiSolidHeartCircle} from "react-icons/bi";
import NavigatorIcon from "@/components/floating_navigator/navigator_icon";

type Props = {
  bg: string,
  selectedColor: string,
  selected: number,
};

export default function FloatingNavigator(props: Props) {
  return (
    <div className="absolute flex justify-center md:justify-end bottom-0 left-0 w-full z-40">
      <div className={"flex justify-center px-4 py-1 mb-4 md:rotate-90 w-64 md:mb-28 md:mr-[416px] rounded-lg shadow-lg shadow-black/30 " + props.bg}>
        <NavigatorIcon color={props.selectedColor} selected={props.selected === 0} href="#section-1">
          <BiSolidHeartCircle />
        </NavigatorIcon>
        <NavigatorIcon color={props.selectedColor} selected={props.selected === 1} href="#section-2">
          <BiSolidBookReader />
        </NavigatorIcon>
        <NavigatorIcon color={props.selectedColor} selected={props.selected === 2} href="#section-3">
          <BiSolidCalendarStar />
        </NavigatorIcon>
        <NavigatorIcon color={props.selectedColor} selected={props.selected === 3} href="#section-4">
          <BiSolidGift />
        </NavigatorIcon>
        <NavigatorIcon color={props.selectedColor} selected={props.selected === 4} href="#section-5">
          <BiSolidChat />
        </NavigatorIcon>
      </div>
    </div>
  );
}
