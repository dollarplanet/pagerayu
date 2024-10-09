import {PageIndexContext} from "@/app/inv/context/page-index-context";
import Image from "next/image";
import {useContext} from "react";
import awan1 from "./assets/awan1.svg";
import awan2 from "./assets/awan2.svg";
import awan3 from "./assets/awan3.svg";
import rumah from "./assets/rumah.svg";
import BrideForm from "@/app/inv/components/bride-form";
import dynamic from "next/dynamic";

const EditableText = dynamic(() => import("@/app/inv/components/editable-text"));
const BasicText = dynamic(() => import("@/app/inv/components/basic-text"));

type Props = {
  photo?: string;
  bride: "man" | "woman";
  name: string;
  mother: string;
  father: string;
  relation: string;
  relationKey: string;
  edit?: boolean;
  url: string;
}

export default function(props: Props) {
  const {onTouchEnd, onTouchMove, onTouchStart, onWheel} = useContext(PageIndexContext)!;
  const TextEdit = props.edit ? EditableText : BasicText;

  return (
    <div onWheel={onWheel} onTouchEnd={onTouchEnd} onTouchMove={onTouchMove} onTouchStart={onTouchStart} className="relative overflow-hidden h-view bg-[radial-gradient(#FABE74,#EF9344,#9C6030)]">
      {props.edit && <BrideForm url={props.url} bride="woman" />}

      <div className="relative flex flex-col items-center justify-center h-full w-full">
        {/* {props.children} */}
        {/* <div className="absolute animate-slideInBottom3 bottom-4 left-0 w-[35%]">
          <div className="w-full animate-upDown4">
            <Image onDragStart={e => e.preventDefault()} className="w-full animate-leftRight3" alt="decoration" width={0} height={0} src={rumah} />
          </div>
        </div> */}

        <div className="absolute animate-slideInBottom3 top-0 right-0 w-52">
          <div className="w-full animate-upDown4">
            <Image onDragStart={e => e.preventDefault()} className="w-full animate-leftRight3" alt="decoration" width={0} height={0} src={rumah} />
          </div>
        </div>

        <div className="w-full h-full py-28">
          <div className="relative w-full h-full px-8 md:px-12">
            <div className="w-full h-full animate-slideInBottom p-2 rounded-3xl overflow-clip bg-gradient-to-b from-[#110B08] via-red-900/70 to-[#110B08]/50">
              <div className="relative w-full h-full bg-[#110B08] rounded-3xl overflow-clip">
                {props.photo && <Image onDragStart={e => e.preventDefault()} fill alt="cover" className="object-cover object-center" src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + props.photo} />}
              </div>
            </div>

            <div className="absolute bottom-10 md:bottom-16 left-0 w-full text-white animate-slideInBottom py-4 px-2 bg-[#110b08]/70">
              <div className="flex-col items-center">
                <p className="font-greatVibes text-3xl font-semibold pb-4">{props.name}</p>
                <TextEdit url={props.url} name={props.relationKey} className="h-5 text-xs">{props.relation}</TextEdit>
                <TextEdit url={props.url} name={`${props.bride}Father`} className="h-5 text-sm font-medium" >{props.father}</TextEdit>
                <TextEdit url={props.url} name={`${props.bride}Mother`} className="h-5 text-sm font-medium" >{props.mother}</TextEdit>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute animate-slideInBottom1 bottom-0 right-0 w-full">
          <Image onDragStart={e => e.preventDefault()} className="animate-upDown1 w-full" alt="decoration" width={0} height={0} src={awan3} />
        </div>
        <div className="absolute animate-slideInBottom2 -bottom-1 right-0 w-full">
          <Image onDragStart={e => e.preventDefault()} className="w-full animate-upDown4" alt="decoration" width={0} height={0} src={awan2} />
        </div>
        <div className="absolute animate-slideInBottom -bottom-5 right-0 w-full">
          <Image onDragStart={e => e.preventDefault()} className="w-full animate-upDown3" alt="decoration" width={0} height={0} src={awan1} />
        </div>
      </div>
    </div>
  );
}