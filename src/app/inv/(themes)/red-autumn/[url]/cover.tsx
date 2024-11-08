import Image from "next/image";
import { MainProps } from "../../main-prop";
import dynamic from "next/dynamic";
import { useContext } from "react";
import { PageIndexContext } from "@/app/inv/context/page-index-context";
import { LadiesFirstForm } from "@/app/inv/components/ladies-first-form";
import { CoverForm } from "@/app/inv/components/cover-form";

const EditableText = dynamic(() => import("@/app/inv/components/editable-text").then(mod => mod.EditableText));
const BasicText = dynamic(() => import("@/app/inv/components/basic-text").then(mod => mod.BasicText));

export function Cover(props: MainProps) {
  const TextEdit = props.edit ? EditableText : BasicText;
  const { currentPage, openCover } = useContext(PageIndexContext)!;

  const Man = () => <TextEdit url={props.data.url} name="manNickname">{props.data.detail?.manNickname}</TextEdit>;
  const Woman = () => <TextEdit url={props.data.url} name="womanNickname">{props.data.detail?.womanNickname}</TextEdit>;

  return (
    <div className="z-50 md:z-10 relative h-full bg-gradient-to-b from-[#750027] to-[#DB0049]">
      {props.data.detail?.cover && <Image priority onDragStart={e => e.preventDefault()} fill alt="image" className="object-cover object-center" src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + props.data.detail!.cover} />}

      {props.edit && <CoverForm url={props.data.url} />}
      {props.edit && <LadiesFirstForm url={props.data.url} defaultChecked={props.data.detail?.ladiesFirst} />}

      <Image priority onDragStart={e => e.preventDefault()} width={0} height={0} alt="image" className="absolute top-20% right-5% w-40% opacity-40" src="/themes/red-autumn/red-autumn3.png" />
      <Image priority onDragStart={e => e.preventDefault()} width={0} height={0} alt="image" className="absolute top-30% left-5% w-40% opacity-40" src="/themes/red-autumn/red-autumn3.png" />
      <Image priority onDragStart={e => e.preventDefault()} width={0} height={0} alt="image" className="absolute bottom-15% left-5% w-40% opacity-40" src="/themes/red-autumn/red-autumn3.png" />
      <Image priority onDragStart={e => e.preventDefault()} width={0} height={0} alt="image" className="absolute bottom-25% right-5% w-40% opacity-40" src="/themes/red-autumn/red-autumn3.png" />

      <div className="absolute top-0 left-0 w-full p-20% md:p-15%">
        <Image priority onDragStart={e => e.preventDefault()} width={0} height={0} alt="image" className="absolute bottom-0 left-0 w-full" src="/themes/red-autumn/red-autumn1.png" />
      </div>

      <div className="absolute bottom-0 left-0 w-full p-20% md:p-15%">
        <Image priority onDragStart={e => e.preventDefault()} width={0} height={0} alt="image" className="absolute top-0 left-0 w-full" src="/themes/red-autumn/red-autumn1.png" />
      </div>


      <div className="relative flex flex-col gap-8 items-center justify-center w-full h-full font-greatVibes font-bold text-4xl text-start z-10">
        <div className="flex items-center justify-center w-full py-8 px-4 bg-white text-[#750027] shadow-lg shadow-black/50">
          <div className="flex gap-2 font-kalnia font-medium text-lg">
            {props.data.detail?.ladiesFirst ? <Woman /> : <Man />}
            <span>&</span>
            {props.data.detail?.ladiesFirst ? <Man /> : <Woman />}
          </div>
        </div>

        {props.guestName && <p className="relative font-albert text-sm pt-2 text-white">Yth. {props.guestName}</p>}

        {((currentPage() === "COVER")) && <div onClick={openCover} className="font-albert mb-4 !rounded-full !bg-pink-950 text-white text-base px-4 py-2 font-bold cursor-pointer">
          Buka Undangan
        </div>}
      </div>
    </div>
  );
}