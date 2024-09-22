import Image from "next/image";
import {MainProps} from "../../main-prop";
import dynamic from "next/dynamic";
import {useContext} from "react";
import {CoverContext} from "@/app/inv/context/cover-context";
import Spinner from "@/components/spinner";
import {PageIndexContext} from "@/app/inv/context/page-index-context";
import awan1 from "./assets/awan1.svg";
import awan2 from "./assets/awan2.svg";
import awan3 from "./assets/awan3.svg";
import awan4 from "./assets/awan4.svg";
import wayang from "./assets/wayang.svg";
import rumah from "./assets/rumah.svg";

const EditableText = dynamic(() => import("@/app/inv/components/editable-text"));
const BasicText = dynamic(() => import("@/app/inv/components/basic-text"));

export default function(props: MainProps) {
  const TextEdit = props.edit ? EditableText : BasicText;
  const {snowReady} = useContext(CoverContext)!;
  const {currentPage, openCover} = useContext(PageIndexContext)!;

  return (
    <div className="z-50 md:z-10 relative h-full bg-[radial-gradient(#FABE74,#EF9344,#9C6030)]">
      <div className="absolute top-0 left-0 w-full opacity-20  max-w-[500px]">
        <Image onDragStart={e => e.preventDefault()} className="animate-slideInTop w-full" alt="decoration" width={0} height={0} src={awan4} />
      </div>

      <div className="absolute w-full bottom-0 left-0 md:hidden">
        <div className="absolute top-0 right-0 w-full opacity-20">
          <Image onDragStart={e => e.preventDefault()} className="animate-slideInTop w-full" alt="decoration" width={0} height={0} src={awan4} />
        </div>
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom1 bottom-0 right-0 w-full" alt="decoration" width={0} height={0} src={awan3} />
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom3 bottom-16 right-0 w-[40%]" alt="decoration" width={0} height={0} src={wayang} />
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom3 bottom-10 left-0 w-[35%]" alt="decoration" width={0} height={0} src={rumah} />
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom2 -bottom-1 right-0 w-full" alt="decoration" width={0} height={0} src={awan2} />
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom -bottom-5 right-0 w-full" alt="decoration" width={0} height={0} src={awan1} />
      </div>

      <div className="absolute top-0 h-[20vh] w-full" />
      <div className="absolute bottom-0 h-[40vh] w-full bg-gradient-to-b from-transparent to-black hidden md:block" />

      <div className="flex flex-col items-center justify-center w-full h-full font-greatVibes font-bold text-4xl text-start z-10">
        <TextEdit url={props.data.url} name="title4" className="font-albert text-2xl font-black mb-16">{props.data.detail?.title1}</TextEdit>

        <div className="flex items-center justify-center gap-3">
          <TextEdit url={props.data.url} name="manNickname">{props.data.detail?.manNickname}</TextEdit>
          <span>&</span>
        </div>
        <TextEdit url={props.data.url} name="womanNickname">{props.data.detail?.womanNickname}</TextEdit>
        <TextEdit className="font-albert text-sm" url={props.data.url} name="title10">{props.data.detail?.title10}</TextEdit>

        {props.guestName && <p className="font-albert text-sm pt-4">Yth. {props.guestName}</p>}

        {((currentPage() === "COVER")) && <div onClick={() => snowReady && openCover()} className="z-50 mt-8 block font-albert mb-4 !rounded-full !bg-gray-600/70 text-base px-4 py-2 font-bold cursor-pointer">
          {snowReady && "Buka Undangan"}
          {!snowReady && <Spinner className="!max-h-6 !mx-10" />}
        </div>}
      </div>
    </div>
  );
}