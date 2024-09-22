"use client";
import dynamic from "next/dynamic";
import ClickBehaviour from "@/app/inv/cover-behaviour/click-behaviour";
import {MainProps} from "../../main-prop";
import Cover from "./cover";
import Wrapper from "./wrapper";
import {useContext, useEffect} from "react";
import {PageIndexContext} from "@/app/inv/context/page-index-context";
import Image from "next/image";
import {GiftFormModalContext} from "@/app/inv/context/gift-form-modal-context";
import GreetingList from "@/app/inv/components/greeting-list";
import ReactPlayer from "react-player/youtube";
import {dayName, monthAndYear, timeOnlyFormated} from "@/helpers/date-formatter";
import DateForm from "@/app/inv/components/date-form";

const EditableText = dynamic(() => import("@/app/inv/components/editable-text"));
const EditableTextarea = dynamic(() => import("@/app/inv/components/editable-textarea"));
const BasicText = dynamic(() => import("@/app/inv/components/basic-text"));
const GalleryForm = dynamic(() => import("@/app/inv/components/gallery-form"));
const StoryForm = dynamic(() => import("@/app/inv/components/story-form"));
const BrideForm = dynamic(() => import("@/app/inv/components/bride-form"));
const GiftForm = dynamic(() => import("@/app/inv/components/gift-form"));
const GreetingForm = dynamic(() => import("@/app/inv/components/greeting-form"));
const VideoForm = dynamic(() => import("@/app/inv/components/video-form"));
const Gallery = dynamic(() => import("@/app/inv/components/gallery"));
const Story = dynamic(() => import("@/app/inv/components/story"));
const GiftList = dynamic(() => import("@/app/inv/components/gift-list"));

export default function(props: MainProps) {
  const detail = props.data.detail;
  const TextEdit = props.edit ? EditableText : BasicText;
  const TextareaEdit = props.edit ? EditableTextarea : BasicText;
  const {currentPage, pageActive} = useContext(PageIndexContext)!;
  const {setPayment} = useContext(GiftFormModalContext)!;

  useEffect(() => {
    setPayment(props.payments ?? []);
  }, []);

  if(!detail) return null;

  return (
    <ClickBehaviour navBg="bg-black/50" navFg="text-white/50" url={props.data.url} data={props.data} edit={props.edit} Cover={() => <Cover {...props} />}>
      <div className="font-albert flex flex-col items-stretch leading-8 w-full h-full text-center">

        {(["COVER", "OPENING"].includes(currentPage())) && <Wrapper>
          <div>
            <TextEdit url={props.data.url} className="font-greatVibes text-4xl animate-fadeIn" name="title2">{detail.title2}</TextEdit>
            <div className="h-8" />
            <TextareaEdit url={props.data.url} name="sentence1" className="px-8 text-sm animate-fadeIn">{detail.sentence1}</TextareaEdit>
          </div>
        </Wrapper>}

        {(currentPage() === "BRIDE") && <Wrapper>
          <div className="w-full px-8 flex flex-col items-stretch gap-8">
            <div className="w-full flex justify-start items-center gap-4 animate-slideInLeft">
              <div className="relative w-28 h-28 max-w-28 max-h-28 animate-fadeIn">
                {props.edit && <BrideForm url={props.data.url} bride="woman" />}
                <Image onDragStart={e => e.preventDefault()} src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + detail!.womanPhoto} alt="image1" className="w-28 h-28 max-w-28 max-h-28 object-cover rounded-full overflow-clip" width={0} height={0} />
              </div>
              <div className="flex-1 flex-col items-start text-start">
                <p className="font-greatVibes text-3xl font-semibold">{props.data.woman}</p>
                <TextEdit {...(props.edit ? {leftSide: true} : {})} url={props.data.url} name="title8" className="h-5 text-xs">{detail.title8}</TextEdit>
                <TextEdit {...(props.edit ? {leftSide: true} : {})} url={props.data.url} name="womanFather" className="h-5 text-sm font-medium" >{detail.womanFather}</TextEdit>
                <TextEdit {...(props.edit ? {leftSide: true} : {})} url={props.data.url} name="womanMother" className="h-5 text-sm font-medium" >{detail.womanMother}</TextEdit>
              </div>
            </div>

            <div className="self-center text-6xl font-greatVibes animate-fadeIn">
              <p className="animate-shakeRotate">&</p>
            </div>

            <div className="w-full flex justify-end items-center gap-4 animate-slideInRight">
              <div className="flex-1 flex-col items-end text-end">
                <p className="font-greatVibes text-3xl font-semibold">{props.data.man}</p>
                <TextEdit url={props.data.url} name="title9" className="h-5 text-xs">{detail.title9}</TextEdit>
                <TextEdit url={props.data.url} name="manFather" className="h-5 text-sm font-medium" >{detail.manFather}</TextEdit>
                <TextEdit url={props.data.url} name="manMother" className="h-5 text-sm font-medium" >{detail.manMother}</TextEdit>
              </div>
              <div className="relative w-28 h-28 max-w-28 max-h-28 animate-fadeIn">
                {props.edit && <BrideForm url={props.data.url} bride="man" />}
                <Image onDragStart={e => e.preventDefault()} src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + detail!.manPhoto} alt="image1" className="w-28 h-28 max-w-28 max-h-28 object-cover rounded-full overflow-clip" width={0} height={0} />
              </div>
            </div>
          </div>
        </Wrapper>}

        {(pageActive("GALLERY") || props.edit) && (currentPage() === "GALLERY") && <Wrapper>
          <Gallery edit={props.edit} data={props.data.gallery} />
          {props.edit && <GalleryForm url={props.data.url} />}
        </Wrapper>}

        {(currentPage() === "CONTRACT") && <Wrapper>
          <div className="p-2 border-2 border-gray-300 animate-fadeIn m-4">
            <div className="p-8 b border-8 border-gray-300 bg-white/50">
              <TextEdit url={props.data.url} name="title5" className="font-greatVibes text-4xl font-medium mb-16">{detail.title5}</TextEdit>
              <p className="font-medium text-4xl">{dayName(detail.contract)}</p>
              <p className="font-black text-8xl">{detail.contract.getDate()}</p>
              <p className="font-medium text-4xl">{monthAndYear(detail.contract)}</p>
              <hr className="border-2 my-4" />
              <p>Pukul {timeOnlyFormated(detail.contract)} s/d selesai</p>
              <hr className="border-2 my-4" />
              <p className="font-semibold text-lg">Alamat</p>
              <TextEdit {...(props.edit ? {textarea: true} : {})} url={props.data.url} name="contractAddress">{detail.contractAddress}</TextEdit>
            </div>
          </div>
          {props.edit && <DateForm url={props.data.url} field="contract" defaultValue={detail.contract} />}
        </Wrapper>}

        {(currentPage() === "RECEPTION") && <Wrapper>
          <div className="p-2 border-2 border-gray-300 animate-fadeIn m-4">
            <div className="p-8 b border-8 border-gray-300 bg-white/50">
              <TextEdit url={props.data.url} name="title4" className="font-greatVibes text-4xl font-medium mb-16">{detail.title4}</TextEdit>
              <p className="font-medium text-4xl">{dayName(detail.reception)}</p>
              <p className="font-black text-8xl">{detail.reception.getDate()}</p>
              <p className="font-medium text-4xl">{monthAndYear(detail.reception)}</p>
              <hr className="border-2 my-4" />
              <p>Pukul {timeOnlyFormated(detail.reception)} s/d selesai</p>
              <hr className="border-2 my-4" />
              <p className="font-semibold text-lg">Alamat</p>
              <TextEdit {...(props.edit ? {textarea: true} : {})} url={props.data.url} name="receptionAddress">{detail.receptionAddress}</TextEdit>
            </div>
          </div>
          {props.edit && <DateForm url={props.data.url} field="reception" defaultValue={detail.reception} />}
        </Wrapper>}

        {(pageActive("STORY") || props.edit) && (currentPage() === "STORY") && <Wrapper>
          <Story edit={props.edit} data={props.data.story} />
          {props.edit && <StoryForm url={props.data.url} />}
        </Wrapper>}

        {(pageActive("VIDEO") || props.edit) && (currentPage() === "VIDEO") && <Wrapper>
          {detail.video && <div className="flex w-full justify-stretch">
            <ReactPlayer url={detail.video}/>
          </div>}
          <TextareaEdit url={props.data.url} name="sentence3" className="px-8 text-sm animate-fadeIn mt-8">{detail.sentence3}</TextareaEdit>
          {props.edit && <VideoForm url={props.data.url} defaultValue={detail.video ?? undefined} />}
        </Wrapper>}

        {(pageActive("GIFT") || props.edit) && (currentPage() === "GIFT") && <Wrapper>
          <TextEdit url={props.data.url} name="title6" className="animate-fadeIn font-greatVibes text-4xl font-medium mb-8">{detail.title6}</TextEdit>
          <GiftList gift={props.data.gift} edit={props.edit} />
          <TextareaEdit url={props.data.url} name="sentence3" className="px-8 text-sm animate-fadeIn mt-8">{detail.sentence3}</TextareaEdit>
          {props.edit && <GiftForm url={props.data.url} />}
        </Wrapper>}

        {(currentPage() === "GREETING") && <Wrapper>
          <TextEdit url={props.data.url} name="title7" className="animate-fadeIn font-greatVibes text-4xl font-medium mb-8">{detail.title7}</TextEdit>
          <GreetingList greeting={props.data.greeting} />
          <GreetingForm  bg="bg-black/50" fg="text-white/50" url={props.data.url} />
          <TextareaEdit url={props.data.url} name="sentence5" className="mt-8 px-8 text-sm animate-fadeIn">{detail.sentence5}</TextareaEdit>
        </Wrapper>}

      </div>
    </ClickBehaviour >
  );
}