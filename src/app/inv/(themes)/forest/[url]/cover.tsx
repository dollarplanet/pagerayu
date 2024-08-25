import Image from "next/image";
import {MainProps} from "../../main-prop";
import dynamic from "next/dynamic";
import {useContext} from "react";
import {CoverContext} from "@/app/inv/context/cover-context";
import Spinner from "@/components/spinner";
import {PageIndexContext} from "@/app/inv/context/page-index-context";

const EditableText = dynamic(() => import("@/app/inv/components/editable-text"));
const BasicText = dynamic(() => import("@/app/inv/components/basic-text"));
const CoverForm = dynamic(() => import("@/app/inv/components/cover-form"));

export default function(props: MainProps) {
  const TextEdit = props.edit ? EditableText : BasicText;
  const {snowReady} = useContext(CoverContext)!;
  const {page, setPage} = useContext(PageIndexContext)!;

  const openCover = async () => {
    await document.documentElement.requestFullscreen();
    setPage(1);
  };

  return (
    <div className="z-50 md:z-10 relative h-full bg-white">
      <Image fill alt="cover" className="object-cover object-center" src={props.data.detail!.cover} />
      <div className="absolute top-0 h-[20vh] w-full bg-gradient-to-t from-transparent to-white" />
      <div className="absolute bottom-0 h-[40vh] w-full bg-gradient-to-b from-transparent to-black" />

      <div className="absolute bottom-16 left-8 flex flex-col font-greatVibes text-4xl items-start text-start text-white z-10">
        {(page === 0) && <div onClick={() => snowReady && openCover()} className="block font-albert mb-4 !rounded-full !bg-gray-600/70 text-base px-4 py-2 font-bold cursor-pointer">
          {snowReady && "Buka Undangan"}
          {!snowReady && <Spinner className="!max-h-6 !mx-10" />}
        </div>}

        <div className="flex items-center justify-center gap-3">
          <TextEdit url={props.data.url} name="manNickname">{props.data.detail?.manNickname}</TextEdit>
          <span>&</span>
        </div>
        <TextEdit url={props.data.url} name="womanNickname">{props.data.detail?.womanNickname}</TextEdit>
        <TextEdit className="font-albert text-sm" url={props.data.url} name="title10">{props.data.detail?.title10}</TextEdit>

        <p className="font-albert text-sm pt-4">Yth. Budi Rahmatuloh 12A1</p>
      </div>

      <div className="flex flex-col h-full p-8 py-32 items-center">
        {props.edit && <div className="w-full z-50 px-12 max-w-lg font-albert" >
          <CoverForm url={props.data.url} />
        </div>}
      </div>
    </div>
  );
}