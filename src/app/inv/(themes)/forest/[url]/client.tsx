"use client";
import {FullInvitation} from "../../../actions/get-full-invitation-action";
import Image from "next/image";
import dynamic from "next/dynamic";
// import Gallery from "@/app/inv/components/gallery";
// import GreetingInput from "@/app/inv/components/greeting-input";
// import GreetingElement from "@/app/inv/components/greeting-element";
import {payment} from "@prisma/client";
// import GiftList from "@/app/inv/components/gift-list";
// import Story from "@/app/inv/components/story";
import ClickBehaviour from "@/app/inv/cover-behaviour/click-behaviour";
import {useContext} from "react";
import {InView} from "react-intersection-observer";
import {NavigatorContext} from "@/app/inv/context/navigator-context";
// import Button from "@/components/button";

const EditableText = dynamic(() => import("@/app/inv/components/editable-text"));
const EditableTextarea = dynamic(() => import("@/app/inv/components/editable-textarea"));
const BasicText = dynamic(() => import("@/app/inv/components/basic-text"));
// const GalleryForm = dynamic(() => import("@/app/inv/components/gallery-form"));
// const StoryForm = dynamic(() => import("@/app/inv/components/story-form"));
// const BridePhotoForm = dynamic(() => import("@/app/inv/components/bride-photo-form"));
const CoverForm = dynamic(() => import("@/app/inv/components/cover-form"));
// const AddGiftForm = dynamic(() => import("@/app/inv/components/add-gift-form"));

type Props = {
  edit?: boolean,
  data: FullInvitation,
  payments?: payment[],
}

export default function(props: Props) {
  const detail = props.data.detail;
  const TextEdit = props.edit ? EditableText : BasicText;
  const TextareaEdit = props.edit ? EditableTextarea : BasicText;
  const {sec1, sec2} = useContext(NavigatorContext)!;

  const Cover = () => {
    return (
      <div className="z-50 md:z-10 relative h-full">
        <Image fill alt="cover" className="object-cover object-center" src={detail!.cover} />
        <div className="absolute top-0 h-[20vh] w-full bg-gradient-to-t from-transparent to-white" />
        <div className="absolute bottom-0 h-[40vh] w-full bg-gradient-to-b from-transparent to-black" />

        <div className="absolute bottom-16 left-8 flex flex-col font-greatVibes text-4xl items-start text-start text-white z-10">
          <label htmlFor="cover-checkbox" className="block md:hidden font-albert mb-4 !rounded-full !bg-gray-600/70 text-base px-4 py-2 font-bold cursor-pointer">
            Buka Undangan
          </label>

          <div className="flex items-center justify-center gap-3">
            <TextEdit url={props.data.url} name="manNickname">{detail?.manNickname}</TextEdit>
            <span>&</span>
          </div>
          <TextEdit url={props.data.url} name="womanNickname">{detail?.womanNickname}</TextEdit>
          <TextEdit className="font-albert text-sm" url={props.data.url} name="title10">{detail?.title10}</TextEdit>

          <p className="font-albert text-sm pt-4">Yth. Budi Rahmatuloh 12A1</p>
        </div>

        <div className="flex flex-col h-full p-8 py-32 items-center">
          {props.edit && <div className="w-full z-50 px-12 max-w-lg font-albert" >
            <CoverForm url={props.data.url} />
          </div>}
        </div>
      </div>
    );
  };

  return (
    <ClickBehaviour Cover={Cover}>
      <div className="font-albert flex flex-col items-stretch leading-8 w-full h-full text-center">
        <InView id="sec1" className="snap-start h-view mb-[1px]" onChange={inView => sec1.set(inView)}>
          {sec1.value && <div>
            <Image className="w-full animate-slideInTop" alt="decoration" width={0} height={0} src="/templates/forest/a4.png" />
            <div className="h-16" />
            <TextEdit url={props.data.url} className="font-greatVibes text-4xl animate-fadeIn" name="title1">{detail?.title2}</TextEdit>
            <div className="h-8" />
            <TextareaEdit url={props.data.url} name="sentence1" className="px-8 text-sm animate-fadeIn">{detail?.sentence1}</TextareaEdit>
          </div>}
        </InView>

        <InView id="sec2" className="snap-start h-view mb-[1px]" onChange={inView => sec2.set(inView)}>
          {sec2.value && <div>
            <Image className="w-full animate-slideInTop" alt="decoration" width={0} height={0} src="/templates/forest/a4.png" />
            <div className="h-16" />
            <TextEdit url={props.data.url} className="font-greatVibes text-4xl animate-fadeIn" name="title1">{detail?.title2}</TextEdit>
            <div className="h-8" />
            <TextareaEdit url={props.data.url} name="sentence1" className="px-8 text-sm animate-fadeIn">{detail?.sentence1}</TextareaEdit>
          </div>}
        </InView>

      </div>
    </ClickBehaviour>
  );
}