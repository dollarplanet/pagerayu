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


  const ManChar = () => <span>{props.data.detail?.manNickname[0].toUpperCase()}</span>;
  const WomanChar = () => <span>{props.data.detail?.womanNickname[0].toUpperCase()}</span>;

  return (
    <div className="z-50 md:z-10 relative h-full bg-[radial-gradient(#1163ba,#062c63)] p-8">
      <Image priority onDragStart={e => e.preventDefault()} fill alt="image" className="object-cover object-center" src="/themes/celeste-ocean/celeste-ocean1.jpg" />

      {props.data.detail?.cover && <Image onDragStart={e => e.preventDefault()} fill alt="image" className="object-cover object-center" src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + props.data.detail!.cover} />}

      {props.edit && <CoverForm url={props.data.url} />}
      {props.edit && <LadiesFirstForm url={props.data.url} defaultChecked={props.data.detail?.ladiesFirst} />}

      <div className="relative flex text-[#71bef1] bg-[radial-gradient(#1163ba,#062c63)] border-8 border-[#71bef1] flex-col items-center justify-between w-full h-full font-greatVibes font-bold text-4xl text-start z-10 p-4">
        <Image priority onDragStart={e => e.preventDefault()} alt="image" width={0} height={0} className="h-30%" src="/themes/celeste-ocean/celeste-ocean2.png" />

        <div className="flex flex-col items-center justify-center">
          <div className="flex gap-2 font-kalnia font-medium text-8xl tracking-[-2rem]">
            {props.data.detail?.ladiesFirst ? <WomanChar /> : <ManChar />}
            <div className="pt-10">
              {props.data.detail?.ladiesFirst ? <ManChar /> : <WomanChar />}
            </div>
          </div>
          <div className="flex gap-2 font-kalnia font-medium text-lg">
            {props.data.detail?.ladiesFirst ? <Woman /> : <Man />}
            <span>&</span>
            {props.data.detail?.ladiesFirst ? <Man /> : <Woman />}
          </div>
          {props.guestName && <p className="relative font-albert text-sm pt-4">Yth. {props.guestName}</p>}
        </div>

        {((currentPage() === "COVER")) && <div className="relative pt-16 z-50 w-full flex items-center justify-center">
          <div onClick={openCover} className="font-albert mb-4 !rounded-full !bg-[#6485b6] text-blue-900 text-base px-4 py-2 font-bold cursor-pointer">
            Buka Undangan
          </div>
        </div>}
      </div>
    </div>
  );
}