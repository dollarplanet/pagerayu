import Image from "next/image";
import {MainProps} from "../../main-prop";
import dynamic from "next/dynamic";
import {useContext} from "react";
import {CoverContext} from "@/app/inv/context/cover-context";
import Spinner from "@/components/spinner";
import {PageIndexContext} from "@/app/inv/context/page-index-context";
import awan4 from "./assets/awan4.svg";

const EditableText = dynamic(() => import("@/app/inv/components/editable-text"));
const BasicText = dynamic(() => import("@/app/inv/components/basic-text"));

export default function(props: MainProps) {
  const TextEdit = props.edit ? EditableText : BasicText;
  const {snowReady} = useContext(CoverContext)!;
  const {currentPage, openCover} = useContext(PageIndexContext)!;

  return (
    <div className="z-50 md:z-10 relative h-full bg-[radial-gradient(#FABE74,#EF9344,#9C6030)]">
      <Image onDragStart={e => e.preventDefault()} className="absolute top-0 left-0 w-full max-w-[500px] opacity-20" alt="decoration" width={0} height={0} src={awan4} />

      <div className="absolute top-0 h-[20vh] w-full" />
      <div className="absolute bottom-0 h-[40vh] w-full bg-gradient-to-b from-transparent to-black" />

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