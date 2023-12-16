import {ReactNode} from "react";
import {BiDislike} from "react-icons/bi";

type Props = {
  children?: ReactNode,
  messageType: "loading" | "warning" | "invitation",
  className?: string,
};

export default function FullScreenMessage(props: Props) {
  let icon = <></>;

  switch (props.messageType) {
    case "loading":
      icon = <span className="loading loading-bars loading-md"></span>;
      break;
    case "warning":
      icon = <BiDislike size={30} className="animate-bounce" />;
      break;
    case "invitation":
      icon = <span className="loading loading-bars loading-md"></span>;
      break;
  }

  return (
    <div className={"flex items-center justify-center h-[100dvh] " + props.className}>
      <div className={`${props.children && "shadow-lg shadow-black/10 border m-4 border-gray-400 bg-white rounded-md p-8 font-bold flex justify-center items-center gap-2"}`}>
        {icon}
        {props.children && <p className="text-xl text-left pl-1">{props.children}</p>}
      </div>
    </div>
  );
}
