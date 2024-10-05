import Image from "next/image";
import {MainProps} from "../../main-prop";
import dynamic from "next/dynamic";
import {useContext} from "react";
import {PageIndexContext} from "@/app/inv/context/page-index-context";
import awan1 from "./assets/awan1.svg";
import awan2 from "./assets/awan2.svg";
import awan3 from "./assets/awan3.svg";
import awan4 from "./assets/awan4.svg";
import lentera from "./assets/lentera.svg";
import masjid from "./assets/masjid.svg";
import {CoverContext} from "@/app/inv/context/cover-context";
import LadiesFirstForm from "@/app/inv/components/ladies-first-form";
import CoverForm from "@/app/inv/components/cover-form";

const EditableText = dynamic(() => import("@/app/inv/components/editable-text"));
const BasicText = dynamic(() => import("@/app/inv/components/basic-text"));

export default function(props: MainProps) {
  const TextEdit = props.edit ? EditableText : BasicText;
  const {currentPage, openCover} = useContext(PageIndexContext)!;
  const {snowReady} = useContext(CoverContext)!;

  const Man = () => <TextEdit url={props.data.url} name="manNickname">{props.data.detail?.manNickname}</TextEdit>;
  const Woman = () => <TextEdit url={props.data.url} name="womanNickname">{props.data.detail?.womanNickname}</TextEdit>;

  return (
    <div className="z-50 md:z-10 relative h-full bg-[radial-gradient(#43aade,#2a8cbd,#0d63d4)]">
      {props.data.detail?.cover && <Image onDragStart={e => e.preventDefault()} fill alt="cover" className="object-cover object-center" src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + props.data.detail!.cover} />}

      {props.edit && <CoverForm url={props.data.url} />}
      {props.edit && <LadiesFirstForm url={props.data.url} defaultChecked={props.data.detail?.ladiesFirst} />}

      {snowReady && <div className="absolute top-0 left-0 w-full">
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInTop top-0 -right-0 w-10%" alt="decoration" width={0} height={0} src={lentera} />
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInTop2 top-0 right-0 w-20%" alt="decoration" width={0} height={0} src={lentera} />
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInTop3 -top-28 left-0 w-30%" alt="decoration" width={0} height={0} src={lentera} />
      </div>}

      {snowReady && <div className="absolute w-full bottom-0 left-0">
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom2 -bottom-0 right-0 w-20%" alt="decoration" width={0} height={0} src={awan2} />
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom2 -bottom-0 left-0 w-20%" alt="decoration" width={0} height={0} src={awan4} />
        <div className="flex justify-center absolute animate-slideInBottom4 -bottom-8 right-0 w-full">
          <Image onDragStart={e => e.preventDefault()} className="w-30%" alt="decoration" width={0} height={0} src={masjid} />
        </div>
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom -bottom-8 right-0 w-20%" alt="decoration" width={0} height={0} src={awan1} />
        <Image onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom -bottom-8 left-0 w-20%" alt="decoration" width={0} height={0} src={awan3} />
      </div>}

      <div className="absolute top-0 h-[20vh] w-full" />
      <div className="absolute top-0 h-[20vh] w-full bg-gradient-to-t from-transparent to-black/50 hidden md:block" />
      <div className="absolute bottom-0 h-[40vh] w-full bg-gradient-to-b from-transparent to-black hidden md:block" />

      <div className="flex flex-col items-center justify-center w-full h-full font-greatVibes font-bold text-4xl text-start z-10">
        <TextEdit url={props.data.url} name="title4" className="font-albert text-2xl font-black mb-16">{props.data.detail?.title1}</TextEdit>

        {props.data.detail?.ladiesFirst ? <Woman /> : <Man />}
        <TextEdit className="font-luckiestGuy text-xl" url={props.data.url} name="title12">{props.data.detail?.title12}</TextEdit>
        {props.data.detail?.ladiesFirst ? <Man /> : <Woman />}
        <TextEdit className="font-albert text-sm" url={props.data.url} name="title10">{props.data.detail?.title10}</TextEdit>

        {props.guestName && <p className="font-albert text-sm pt-4">Yth. {props.guestName}</p>}

        {((currentPage() === "COVER")) && <div onClick={openCover} className="z-50 mt-8 block font-albert mb-4 !rounded-full !bg-blue-900/50 text-base px-4 py-2 font-bold cursor-pointer">
          Buka Undangan
        </div>}
      </div>
    </div>
  );
}