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
    <div className="z-50 md:z-10 relative h-full bg-gradient-to-b from-[#808720] to-[#3D410B]">
      {props.data.detail?.cover && <Image priority onDragStart={e => e.preventDefault()} fill alt="image" className="object-cover object-center" src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + props.data.detail!.cover} />}

      {props.edit && <CoverForm url={props.data.url} />}
      {props.edit && <LadiesFirstForm url={props.data.url} defaultChecked={props.data.detail?.ladiesFirst} />}


      <div className="absolute top-0 right-0 w-40% p-20% bg-white/25 rounded-full blur-2xl" />
      <div className="absolute bottom-30% left-0 w-20% p-10% bg-white/25 rounded-full blur-2xl" />

      <Image priority onDragStart={e => e.preventDefault()} className="absolute -bottom-4 -right-25% md:-right-15% h-70%" alt="decoration" width={0} height={0} src="/themes/lily/lily1.png" />

      <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-70 top-10% left-8 w-24" alt="decoration" width={0} height={0} src="/themes/lily/lily4.png" />
      <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-70 top-20% right-16 w-24" alt="decoration" width={0} height={0} src="/themes/lily/lily5.png" />
      <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-70 bottom-5% left-4 w-24" alt="decoration" width={0} height={0} src="/themes/lily/lily6.png" />

      <div className="flex text-white flex-col items-center justify-start py-16 w-full h-full font-greatVibes font-bold text-4xl text-start z-10">
        <div className="flex gap-2 font-islandMoments font-normal text-8xl tracking-[-2rem]">
          {props.data.detail?.ladiesFirst ? <WomanChar /> : <ManChar />}
          <div className="pt-10">
            {props.data.detail?.ladiesFirst ? <ManChar /> : <WomanChar />}
          </div>
        </div>

        <div className="flex gap-2 font-albert text-lg">
          {props.data.detail?.ladiesFirst ? <Woman /> : <Man />}
          <span>&</span>
          {props.data.detail?.ladiesFirst ? <Man /> : <Woman />}
        </div>
        <TextEdit className="font-albert font-normal text-base" url={props.data.url} name="title10">{props.data.detail?.title10}</TextEdit>

        {props.guestName && <p className="relative font-albert text-sm pt-4">Yth. {props.guestName}</p>}

      </div>

      {((currentPage() === "COVER")) && <div className="absolute bottom-8 left-0 z-50 w-full flex items-center justify-center">
        <div onClick={openCover} className="font-albert mb-4 !rounded-full !bg-[#343C06] text-white text-base px-4 py-2 font-bold cursor-pointer">
          Buka Undangan
        </div>
      </div>}
    </div>
  );
}