import {GreetingCardContract, GreetingCardProps} from "@/models/greeting-card-contract";
import Image from "next/image";

export const CardWrapper: GreetingCardContract = function(props: GreetingCardProps) {
  return (
    <div className="w-full relative">
      <div className="relative w-full p-4 bg-emerald-800 text-white rounded-md">
        {props.children}
      </div>
      <div className={`absolute transform ${!props.onRight && "-scale-x-90"} z-20 -top-8 ${props.onRight ? "-left-6" : "-right-6"}`}>
        <Image alt="Decoration" src={props.decorator ?? ""} width={120} height={200} />
      </div>
    </div>
  );
};
