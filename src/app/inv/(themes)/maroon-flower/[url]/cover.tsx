import Image from "next/image";
import { MainProps } from "../../main-prop";
import dynamic from "next/dynamic";
import { useContext } from "react";
import { PageIndexContext } from "@/app/inv/context/page-index-context";
import {LadiesFirstForm} from "@/app/inv/components/ladies-first-form";
import {CoverForm} from "@/app/inv/components/cover-form";

const EditableText = dynamic(() => import("@/app/inv/components/editable-text").then(mod => mod.EditableText));
const BasicText = dynamic(() => import("@/app/inv/components/basic-text").then(mod => mod.BasicText));

export function Cover(props: MainProps) {
  const TextEdit = props.edit ? EditableText : BasicText;
  const { currentPage, openCover } = useContext(PageIndexContext)!;

  const Man = () => <TextEdit url={props.data.url} name="manNickname">{props.data.detail?.manNickname}</TextEdit>;
  const Woman = () => <TextEdit url={props.data.url} name="womanNickname">{props.data.detail?.womanNickname}</TextEdit>;


  const ManChar = () => <span>{props.data.detail?.manNickname[0].toUpperCase()}</span>;
  const WomanChar = () => <span>{props.data.detail?.womanNickname[0].toUpperCase()}</span>;

  return (
    <div className="z-50 md:z-10 relative h-full bg-gradient-to-b from-[#AF2944] to-[#49111C]">
      {props.data.detail?.cover && <Image priority onDragStart={e => e.preventDefault()} fill alt="image" className="object-cover object-center" src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + props.data.detail!.cover} />}

      {props.edit && <CoverForm url={props.data.url} />}
      {props.edit && <LadiesFirstForm url={props.data.url} defaultChecked={props.data.detail?.ladiesFirst} />}


      <div className="absolute top-0 right-0 w-40% p-20% bg-red-300/40 rounded-full blur-2xl" />
      <div className="absolute bottom-0 left-0 w-20% p-10% bg-red-300/40 rounded-full blur-2xl" />

      <Image priority onDragStart={e => e.preventDefault()} className="absolute top-50% right-2 w-24" alt="decoration" width={0} height={0} src="/themes/maroon-flower/leaf1.png" />
      <Image priority onDragStart={e => e.preventDefault()} className="absolute top-4 right-50% w-16" alt="decoration" width={0} height={0} src="/themes/maroon-flower/leaf2.png" />
      <Image priority onDragStart={e => e.preventDefault()} className="absolute top-40% left-10 w-20" alt="decoration" width={0} height={0} src="/themes/maroon-flower/leaf3.png" />

      <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-70 top-70% right-40 w-8" alt="decoration" width={0} height={0} src="/themes/maroon-flower/leaf1.png" />
      <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-70 top-30% left-32 w-12" alt="decoration" width={0} height={0} src="/themes/maroon-flower/leaf3.png" />
      <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-70 bottom-10% right-10 w-12" alt="decoration" width={0} height={0} src="/themes/maroon-flower/leaf2.png" />

      <div className="flex text-white flex-col items-center justify-center w-full h-full font-greatVibes font-bold text-4xl text-start z-10">
        <TextEdit url={props.data.url} name="title1" className="font-albert text-2xl font-semibold mb-16">{props.data.detail?.title1}</TextEdit>

        <div className="flex gap-2 font-islandMoments font-normal text-8xl tracking-[-2rem]">
          {props.data.detail?.ladiesFirst ? <WomanChar /> : <ManChar />}
          <div className="pt-10">
            {props.data.detail?.ladiesFirst ? <ManChar /> : <WomanChar />}
          </div>
        </div>

        <div className="flex gap-2 font-albert text-lg mt-8">
          {props.data.detail?.ladiesFirst ? <Woman /> : <Man />}
          <span>&</span>
          {props.data.detail?.ladiesFirst ? <Man /> : <Woman />}
        </div>
        <TextEdit className="font-albert font-normal text-base" url={props.data.url} name="title10">{props.data.detail?.title10}</TextEdit>

        {props.guestName && <p className="relative font-albert text-sm pt-4">Yth. {props.guestName}</p>}

        {((currentPage() === "COVER")) && <div onClick={openCover} className="z-50 mt-8 block font-albert mb-4 !rounded-full !bg-red-950 text-white text-base px-4 py-2 font-bold cursor-pointer">
          Buka Undangan
        </div>}
      </div>
    </div>
  );
}