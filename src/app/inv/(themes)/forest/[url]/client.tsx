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
// import Button from "@/components/button";

const EditableText = dynamic(() => import("@/app/inv/components/editable-text"));
const EditableTextarea = dynamic(() => import("@/app/inv/components/editable-textarea"));
const BasicText = dynamic(() => import("@/app/inv/components/basic-text"));
// const GalleryForm = dynamic(() => import("@/app/inv/components/gallery-form"));
// const StoryForm = dynamic(() => import("@/app/inv/components/story-form"));
const BridePhotoForm = dynamic(() => import("@/app/inv/components/bride-photo-form"));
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
      <div className="font-albert flex flex-col items-stretch leading-8 w-full text-center">
        <Image className="w-full rotate-180" alt="decoration" width={0} height={0} src="/templates/forest/a5.png" />
        <div className="h-16"/>
        <TextEdit url={props.data.url} className="font-greatVibes text-4xl" name="title1">{detail?.title2}</TextEdit>
        <div className="h-8"/>
        <TextareaEdit url={props.data.url} name="sentence1" className="px-8 text-sm">{detail?.sentence1}</TextareaEdit>
        <Image className="w-full my-16" alt="decoration" width={0} height={0} src="/templates/forest/a7.png" />

        <div className="relative w-full">
          <div className="flex flex-row justify-between absolute w-full">
            <Image className="w-28" alt="decoration" width={0} height={0} src="/templates/forest/a2.png" />
            <Image className="w-48 self-end" alt="decoration" width={0} height={0} src="/templates/forest/a1.png" />
          </div>

          <div className="flex flex-col items-center relative z-10">
            <div className="flex justify-center items-center self-center realtive m-8">
              <div className="relative">
                <div className="border-2 border-lime-900/50 rounded-full w-[150px] h-[150px] absolute top-1 right-2" />
                <Image className="relative !w-48 rounded-full max-h-[150px] max-w-[150px] min-h-[150px] min-w-[150px] object-cover" alt="decoration" width={0} height={0} src={detail!.manPhoto} />
                <div className="border border-green-900 rounded-full w-[150px] h-[150px] absolute bottom-1 left-1" />
              </div>
            </div>
            {props.edit && <div className="py-8 px-12 flex flex-col w-full">
              <BridePhotoForm bride="man" url={props.data.url} />
            </div>}
            <div className="flex flex-col font-bold items-center">
              <p className="font-greatVibes text-3xl">{props.data.man}</p>
              <TextEdit url={props.data.url} name="title9" className="text-xs font-medium" >{detail?.title9}</TextEdit>
              <TextEdit url={props.data.url} name="manFather" >{detail?.manFather}</TextEdit>
              <TextEdit className="-mt-2" url={props.data.url} name="manMother" >{detail?.manMother}</TextEdit>
            </div>

            <div className="flex w-full items-center justify-center self-center relative m-8 mt-16">
              <div className="relative">
                <div className="border-2 border-lime-900/50 rounded-full w-[150px] h-[150px] absolute top-1 right-2" />
                <Image className="relative !w-48 rounded-full max-h-[150px] max-w-[150px] min-h-[150px] min-w-[150px] object-cover" alt="decoration" width={0} height={0} src={detail!.womanPhoto} />
                <div className="border border-green-900 rounded-full w-[150px] h-[150px] absolute bottom-1 left-1" />
              </div>
            </div>
            {props.edit && <div className="py-8 px-12 flex flex-col w-full">
              {props.edit && <BridePhotoForm bride="woman" url={props.data.url} />}
            </div>}
            <div className="flex flex-col font-bold items-center">
              <p className="font-greatVibes text-3xl">{props.data.woman}</p>
              <TextEdit url={props.data.url} name="title9" className="text-xs font-medium" >{detail?.title8}</TextEdit>
              <TextEdit url={props.data.url} name="womanFather" >{detail?.womanFather}</TextEdit>
              <TextEdit className="-mt-2" url={props.data.url} name="womanMother" >{detail?.womanMother}</TextEdit>
            </div>
          </div>
        </div>

        <div className="flex flex-col w-full items-stretch px-8 mt-16">
          <Image className="w-full" alt="decoration" width={0} height={0} src="/templates/forest/a5.png" />
          <div className="relative w-full p-4 py-8 shadow-lg rounded-lg overflow-clip">
            <Image fill alt="cover" className="object-cover" src="/templates/forest/a6.jpg" />

            <div className="flex flex-col items-center relative">
              <TextEdit url={props.data.url} name="title4" className="font-greatVibes text-3xl">{detail?.title4}</TextEdit>
              <TextEdit url={props.data.url} name="receptionDate" >{detail?.receptionDate}</TextEdit>
              <TextEdit url={props.data.url} name="receptionTime" >{detail?.receptionTime}</TextEdit>
              <TextEdit url={props.data.url} name="receptionAddress" >{detail?.receptionAddress}</TextEdit>
              <TextEdit url={props.data.url} name="title4" className="font-greatVibes text-3xl mt-14">{detail?.title5}</TextEdit>
              <TextEdit url={props.data.url} name="contractDate" >{detail?.contractDate}</TextEdit>
              <TextEdit url={props.data.url} name="contractTime" >{detail?.contractTime}</TextEdit>
              <TextEdit url={props.data.url} name="contractAddress" >{detail?.contractAddress}</TextEdit>
            </div>
          </div>
          <Image className="w-full rotate-180" alt="decoration" width={0} height={0} src="/templates/forest/a5.png" />
        </div>
      </div>
    </ClickBehaviour>
  );
}