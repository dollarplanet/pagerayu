import {BiSolidBookReader, BiSolidCalendarStar, BiSolidChat, BiSolidGift, BiSolidHeartCircle} from "react-icons/bi";
import NavigatorIcon from "@/components/floating_navigator/navigator_icon";
import {useState} from "react";

type Props = {
  bg: string,
  selectedColor: string,
  onChanged: (index: number) => void
};

export default function FloatingNavigator(props: Props) {
  const [selectedIndex, setSelected] = useState(0);

  const icons = [
    <NavigatorIcon color={props.selectedColor} selected={selectedIndex === 0} href="#section-1">
      <BiSolidHeartCircle />
    </NavigatorIcon>,
    <NavigatorIcon color={props.selectedColor} selected={selectedIndex === 1} href="#section-2">
      <BiSolidBookReader />
    </NavigatorIcon>,
    <NavigatorIcon color={props.selectedColor} selected={selectedIndex === 2} href="#section-3">
      <BiSolidCalendarStar />
    </NavigatorIcon>,
    <NavigatorIcon color={props.selectedColor} selected={selectedIndex === 3} href="#section-4">
      <BiSolidGift />
    </NavigatorIcon>,
    <NavigatorIcon color={props.selectedColor} selected={selectedIndex === 4} href="#section-5">
      <BiSolidChat />
    </NavigatorIcon>,
  ];

  return (
    <div className="absolute flex justify-center md:justify-end bottom-0 left-0 w-full z-40">
      <div className={"flex md:rotate-90 w-64 mb-4 md:mb-28 md:mr-[416px] px-4 py-1 rounded-lg shadow-lg shadow-black/30 " + props.bg}>
        {icons.map(function(value, index) {
          return (
            <button onClick={function() {
              setSelected(index);
              props.onChanged?.(index);
            }}>
              {value}
            </button>
          );
        })}
      </div>
    </div>
  );
}
