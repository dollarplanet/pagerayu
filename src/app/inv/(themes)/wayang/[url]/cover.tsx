import Image from "next/image";
import {MainProps} from "../../main-prop";
import dynamic from "next/dynamic";
import {useContext} from "react";
import {PageIndexContext} from "@/app/inv/context/page-index-context";
import {LadiesFirstForm} from "@/app/inv/components/ladies-first-form";
import {CoverForm} from "@/app/inv/components/cover-form";

const EditableText = dynamic(() => import("@/app/inv/components/editable-text").then(mod => mod.EditableText));
const BasicText = dynamic(() => import("@/app/inv/components/basic-text").then(mod => mod.BasicText));

const rumah = "/themes/wayang/rumah.png";
const wayang = "/themes/wayang/wayang.png";
const awan1 = "/themes/wayang/awan1.png";
const awan2 = "/themes/wayang/awan2.png";
const awan3 = "/themes/wayang/awan3.png";
const awan4 = "/themes/wayang/awan4.png";

export function Cover(props: MainProps) {
  const TextEdit = props.edit ? EditableText : BasicText;
  const {currentPage, openCover} = useContext(PageIndexContext)!;

  const Man = () => <TextEdit url={props.data.url} name="manNickname">{props.data.detail?.manNickname}</TextEdit>;
  const Woman = () => <TextEdit url={props.data.url} name="womanNickname">{props.data.detail?.womanNickname}</TextEdit>;

  return (
    <div className="z-50 md:z-10 relative h-full bg-[radial-gradient(#FABE74,#EF9344,#9C6030)]">
      {props.data.detail?.cover && <Image priority onDragStart={e => e.preventDefault()} fill alt="image" className="object-cover object-center" src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + props.data.detail!.cover} />}

      {props.edit && <CoverForm url={props.data.url} />}
      {props.edit && <LadiesFirstForm url={props.data.url} defaultChecked={props.data.detail?.ladiesFirst} />}

      <div className="absolute top-0 left-0 w-full opacity-20  max-w-[500px]">
        <Image priority onDragStart={e => e.preventDefault()} className="animate-slideInTop w-full" alt="decoration" width={0} height={0} src={awan4} />
      </div>

      <div className="absolute w-full bottom-0 left-0">
        <Image priority onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom1 bottom-0 right-0 w-full" alt="decoration" width={0} height={0} src={awan3} />
        <Image priority onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom3 bottom-16 right-0 w-[40%]" alt="decoration" width={0} height={0} src={wayang} />
        <Image priority onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom3 bottom-10 left-0 w-[35%]" alt="decoration" width={0} height={0} src={rumah} />
        <Image priority onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom2 -bottom-1 right-0 w-full" alt="decoration" width={0} height={0} src={awan2} />
        <Image priority onDragStart={e => e.preventDefault()} className="absolute animate-slideInBottom -bottom-5 right-0 w-full" alt="decoration" width={0} height={0} src={awan1} />
      </div>

      <div className="absolute top-0 h-[20vh] w-full" />

      <div className="flex flex-col items-center justify-center w-full h-full font-greatVibes font-bold text-4xl text-start z-10">
        <TextEdit url={props.data.url} name="title1" className="font-albert text-2xl font-black mb-16">{props.data.detail?.title1}</TextEdit>

        {props.data.detail?.ladiesFirst ? <Woman /> : <Man />}
        <TextEdit url={props.data.url} name="title12">{props.data.detail?.title12}</TextEdit>
        {props.data.detail?.ladiesFirst ? <Man /> : <Woman />}
        <TextEdit className="font-albert text-sm" url={props.data.url} name="title10">{props.data.detail?.title10}</TextEdit>

        {props.guestName && <p className="relative font-albert text-sm pt-4">Yth. {props.guestName}</p>}

        {((currentPage() === "COVER")) && <div onClick={openCover} className="z-50 mt-8 block font-albert mb-4 !rounded-full !bg-red-900/50 text-base px-4 py-2 font-bold cursor-pointer">
          Buka Undangan
        </div>}
      </div>
    </div>
  );
}