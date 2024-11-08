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
    <div className="z-50 md:z-10 relative h-full bg-gradient-to-b from-[#AB95FF] to-[#452081]">
      {props.data.detail?.cover && <Image priority onDragStart={e => e.preventDefault()} fill alt="image" className="object-cover object-center" src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + props.data.detail!.cover} />}

      {props.edit && <CoverForm url={props.data.url} />}
      {props.edit && <LadiesFirstForm url={props.data.url} defaultChecked={props.data.detail?.ladiesFirst} />}


      <div className="absolute bottom-20% -right-35% w-70% p-35% bg-purple-300/20 rounded-full blur" />
      <div className="absolute bottom-10% left-8 w-20% p-10% bg-purple-300/20 rounded-full blur" />
      <div className="absolute top-10% left-16 w-30% p-15% bg-purple-300/20 rounded-full blur" />

      <Image priority onDragStart={e => e.preventDefault()} className="absolute -bottom-10% right-0 h-90%" alt="decoration" width={0} height={0} src="/themes/lavender/lavender1.png" />
      <Image priority onDragStart={e => e.preventDefault()} className="absolute -bottom-50% right-10% h-90%" alt="decoration" width={0} height={0} src="/themes/lavender/lavender1.png" />

      <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-70 top-5% left-40% w-16" alt="decoration" width={0} height={0} src="/themes/lavender/lavender2.png" />
      <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-70 top-10% right-16 w-16" alt="decoration" width={0} height={0} src="/themes/lavender/lavender3.png" />
      <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-70 bottom-50% left-4 w-16" alt="decoration" width={0} height={0} src="/themes/lavender/lavender4.png" />
      <Image priority onDragStart={e => e.preventDefault()} className="absolute blur-sm opacity-70 bottom-10% left-30% w-12" alt="decoration" width={0} height={0} src="/themes/lavender/lavender3.png" />

      <div className="flex text-white flex-col items-center justify-start py-16 pr-32 pt-32 w-full h-full font-greatVibes font-bold text-4xl text-start z-10">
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

        {((currentPage() === "COVER")) && <div className="relative pt-16 z-50 w-full flex items-center justify-center">
          <div onClick={openCover} className="font-albert mb-4 !rounded-full !bg-purple-950/50 text-white text-base px-4 py-2 font-bold cursor-pointer">
            Buka Undangan
          </div>
        </div>}
      </div>
    </div>
  );
}