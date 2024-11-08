import {PageIndexContext} from "@/app/inv/context/page-index-context";
import Image from "next/image";
import {useContext} from "react";
import {BrideForm} from "@/app/inv/components/bride-form";
import dynamic from "next/dynamic";

const rumah = "/themes/wayang/rumah.png";
const awan1 = "/themes/wayang/awan1.png";
const awan2 = "/themes/wayang/awan2.png";
const awan3 = "/themes/wayang/awan3.png";

const EditableText = dynamic(() => import("@/app/inv/components/editable-text").then(mod => mod.EditableText));
const BasicText = dynamic(() => import("@/app/inv/components/basic-text").then(mod => mod.BasicText));

type Props = {
  photo?: string | null;
  bride: "man" | "woman";
  name: string;
  mother: string;
  father: string;
  relation: string;
  relationKey: string;
  edit?: boolean;
  url: string;
}

export function BrideWrapper(props: Props) {
  const {onTouchEnd, onTouchMove, onTouchStart, onWheel} = useContext(PageIndexContext)!;
  const TextEdit = props.edit ? EditableText : BasicText;

  const text = (
    <div className="flex flex-col items-center text-white h-full w-full justify-center">
      <p className="font-greatVibes text-3xl font-semibold pb-4">{props.name}</p>
      <TextEdit url={props.url} name={props.relationKey} className="h-5 text-xs">{props.relation}</TextEdit>
      <TextEdit url={props.url} name={`${props.bride}Father`} className="h-5 text-sm font-medium" >{props.father}</TextEdit>
      <TextEdit url={props.url} name={`${props.bride}Mother`} className="h-5 text-sm font-medium" >{props.mother}</TextEdit>
    </div>
  );

  return (
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view bg-[radial-gradient(#FABE74,#EF9344,#9C6030)]">
      {props.edit && <BrideForm url={props.url} bride={props.bride} />}

      <div className="relative flex flex-col items-center justify-center h-full w-full">
        <div className="absolute animate-slideInBottom3 top-8 right-0 w-52">
          <div className="w-full animate-upDown4">
            <Image priority onDragStart={e => e.preventDefault()} className="w-full animate-leftRight3" alt="decoration" width={0} height={0} src={rumah} />
          </div>
        </div>

        <div className="w-full h-full py-28">
          <div className="relative w-full h-full px-8 md:px-12">
            <div className="w-full h-full animate-slideInBottom p-2 rounded-3xl overflow-clip bg-gradient-to-b from-[#110B08] via-red-900/70 to-[#110B08]/50">
              <div className="relative w-full h-full bg-[#110B08] rounded-3xl overflow-clip">
                {props.photo && <Image priority onDragStart={e => e.preventDefault()} fill alt="image" className="object-cover object-center" src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + props.photo} />}
                {!props.photo && text}
              </div>
            </div>

            {props.photo && (props.photo !== "") && <div className="absolute bottom-10 md:bottom-16 left-0 w-full animate-slideInBottom py-4 px-2 bg-[#110b08]/70">
              {text}
            </div>}
          </div>
        </div>

        <div className="absolute animate-slideInBottom1 -bottom-5 right-0 w-full">
          <Image priority onDragStart={e => e.preventDefault()} className="animate-upDown1 w-full" alt="decoration" width={0} height={0} src={awan3} />
        </div>
        <div className="absolute animate-slideInBottom2 -bottom-6 right-0 w-full">
          <Image priority onDragStart={e => e.preventDefault()} className="w-full animate-upDown4" alt="decoration" width={0} height={0} src={awan2} />
        </div>
        <div className="absolute animate-slideInBottom -bottom-10 right-0 w-full">
          <Image priority onDragStart={e => e.preventDefault()} className="w-full animate-upDown3" alt="decoration" width={0} height={0} src={awan1} />
        </div>
      </div>
    </div>
  );
}