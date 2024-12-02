"use client";
import dynamic from "next/dynamic";
import { MainProps } from "../../main-prop";
import { Cover } from "./cover";
import { Wrapper } from "./wrapper";
import { useContext, useEffect } from "react";
import { PageIndexContext } from "@/app/inv/context/page-index-context";
import { GiftFormModalContext } from "@/app/inv/context/gift-form-modal-context";
import { dateRel, dayNameRel, monthAndYearRel, timeOnlyRel } from "@/helpers/date-formatter";
import { DateForm } from "@/app/inv/components/date-form";
import { GreetingForm } from "@/app/inv/components/greeting-form";
import { Attribution } from "@/app/inv/components/attribution";
import { FlatWrapper } from "./flat-wrapper";
import Image from "next/image";
import { BrideForm } from "@/app/inv/components/bride-form";
import { PhoneBehaviour } from "@/app/inv/cover-behaviour/phone-behaviour";
import { Background } from "./background";

const EditableText = dynamic(() => import("@/app/inv/components/editable-text").then((mod) => mod.EditableText), { ssr: false });
const EditableTextarea = dynamic(() => import("@/app/inv/components/editable-textarea").then((mod) => mod.EditableTextarea), { ssr: false });
const BasicText = dynamic(() => import("@/app/inv/components/basic-text").then((mod) => mod.BasicText), { ssr: false });
const GalleryForm = dynamic(() => import("@/app/inv/components/gallery-form").then((mod) => mod.GalleryForm), { ssr: false });
const StoryForm = dynamic(() => import("@/app/inv/components/story-form").then((mod) => mod.StoryForm), { ssr: false });
const GiftForm = dynamic(() => import("@/app/inv/components/gift-form").then((mod) => mod.GiftForm), { ssr: false });
const VideoForm = dynamic(() => import("@/app/inv/components/video-form").then((mod) => mod.VideoForm), { ssr: false });
const Gallery = dynamic(() => import("@/app/inv/components/gallery").then((mod) => mod.Gallery), { ssr: false });
const Story = dynamic(() => import("@/app/inv/components/story").then((mod) => mod.Story), { ssr: false });
const GiftList = dynamic(() => import("@/app/inv/components/gift-list").then((mod) => mod.GiftList), { ssr: false });
const GreetingList = dynamic(() => import("@/app/inv/components/greeting-list").then((mod) => mod.GreetingList), { ssr: false });
const SellerAttribution = dynamic(() => import("@/app/inv/components/seller-attribution").then(mod => mod.SellerAttribution), { ssr: false });
const ReactPlayer = dynamic(() => import("react-player/youtube").then((mod) => mod.default), { ssr: false });

export function Client(props: MainProps) {
  const detail = props.data.detail;
  const TextEdit = props.edit ? EditableText : BasicText;
  const TextareaEdit = props.edit ? EditableTextarea : BasicText;
  const { currentPage, pageActive } = useContext(PageIndexContext)!;
  const { setPayment } = useContext(GiftFormModalContext)!;

  useEffect(() => {
    setPayment(props.payments ?? []);
  }, []);

  if (!detail) return null;

  return (
    <PhoneBehaviour bg="bg-red-600" navBg="bg-red-900/50" navFg="text-white/50" url={props.data.url} data={props.data} edit={props.edit} Cover={() => <Cover {...props} />} Background={Background}>
      <div className="font-albert flex flex-col items-stretch leading-8 w-full h-full text-center">

        {(currentPage() === "OPENING") && <Wrapper>
          <div className="p-4">
            <TextEdit url={props.data.url} className="font-greatVibes text-4xl animate-fadeIn" name="title2">{detail.title2}</TextEdit>
            <div className="h-8" />
            <TextareaEdit url={props.data.url} name="sentence1" className="px-8 text-sm animate-fadeIn">{detail.sentence1}</TextareaEdit>
          </div>
        </Wrapper>}

        {(currentPage() === "MAN") && <Wrapper>
          {detail.manPhoto && <div className="animate-fadeIn border-8 mt-16 border-red-200 shadow-2xl shadow-black/30 backdrop-blur p-25% rounded-full bg-[radial-gradient(white,pink,red)] overflow-clip">
            <Image onDragStart={e => e.preventDefault()} fill alt="image" className="object-cover object-center" src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + detail.manPhoto} />
          </div>}

          <div className="flex flex-col items-center mt-8 animate-fadeIn">
            <p className="font-luckiestGuy text-xl font-semibold">{props.data.man}</p>
            <TextEdit url={props.data.url} name="title9" className="h-5 text-xs">{detail.title9}</TextEdit>
            <TextEdit url={props.data.url} name="manFather" className="h-5 text-sm font-medium" >{detail.manFather}</TextEdit>
            <TextEdit url={props.data.url} name="manMother" className="h-5 text-sm font-medium" >{detail.manMother}</TextEdit>
          </div>

          {props.edit && <BrideForm bride="man" url={props.data.url} />}
        </Wrapper>}

        {(currentPage() === "WOMAN") && <Wrapper>
          {detail.manPhoto && <div className="animate-fadeIn border-8 mt-16 border-red-200 shadow-2xl shadow-black/30 backdrop-blur p-25% rounded-full bg-[radial-gradient(white,pink,red)] overflow-clip">
            <Image onDragStart={e => e.preventDefault()} fill alt="image" className="object-cover object-center" src={process.env.NEXT_PUBLIC_PHOTO_BASEURL! + detail.womanPhoto} />
          </div>}

          <div className="flex flex-col items-center mt-8 animate-fadeIn">
            <p className="font-luckiestGuy text-xl font-semibold">{props.data.woman}</p>
            <TextEdit url={props.data.url} name="title9" className="h-5 text-xs">{detail.title9}</TextEdit>
            <TextEdit url={props.data.url} name="womanFather" className="h-5 text-sm font-medium" >{detail.womanFather}</TextEdit>
            <TextEdit url={props.data.url} name="womanMother" className="h-5 text-sm font-medium" >{detail.womanMother}</TextEdit>
          </div>

          {props.edit && <BrideForm bride="woman" url={props.data.url} />}
        </Wrapper>}

        {(pageActive("GALLERY") || props.edit) && (currentPage() === "GALLERY") && <FlatWrapper>
          {(props.data.gallery.length > 0) && <Gallery edit={props.edit} data={props.data.gallery} />}
          {props.edit && <GalleryForm url={props.data.url} />}
        </FlatWrapper>}

        {(currentPage() === "CONTRACT") && <Wrapper>
          <div className="flex w-full h-full items-end pb-24 justify-center p-8">
            <div className="p-8 border-8 text-white border-red-400 rounded-3xl backdrop-blur bg-red-600 animate-fadeIn">
              <TextEdit url={props.data.url} name="title5" className="font-greatVibes text-4xl font-medium">{detail.title5}</TextEdit>
              <p className="font-medium text-4xl">{dayNameRel(detail.contract, detail.contractTimezone)}</p>
              <p className="font-black text-8xl">{dateRel(detail.contract, detail.contractTimezone)}</p>
              <p className="font-medium text-2xl">{monthAndYearRel(detail.contract, detail.contractTimezone)}</p>
              <p>Pukul {timeOnlyRel(detail.contract, detail.contractTimezone)} {detail.contractTimezone}</p>
              <p className="font-semibold text-lg">Alamat</p>
              <TextEdit {...(props.edit ? { textarea: true } : {})} url={props.data.url} name="contractAddress">{detail.contractAddress}</TextEdit>
            </div>
          </div>
          {props.edit && <DateForm url={props.data.url} field="contract" defaultValue={detail.contract} defaultTimezone={detail.contractTimezone} />}
        </Wrapper>}

        {(currentPage() === "RECEPTION") && <Wrapper>
          <div className="flex w-full h-full items-end pb-24 justify-center p-8">
            <div className="p-8 border-8 text-white border-red-400 rounded-3xl backdrop-blur bg-red-600 animate-fadeIn">
              <TextEdit url={props.data.url} name="title4" className="font-greatVibes text-4xl font-medium">{detail.title4}</TextEdit>
              <p className="font-medium text-4xl">{dayNameRel(detail.reception, detail.receptionTimezone)}</p>
              <p className="font-black text-8xl">{dateRel(detail.reception, detail.receptionTimezone)}</p>
              <p className="font-medium text-2xl">{monthAndYearRel(detail.reception, detail.receptionTimezone)}</p>
              <p>Pukul {timeOnlyRel(detail.reception, detail.receptionTimezone)} {detail.receptionTimezone}</p>
              <p className="font-semibold text-lg">Alamat</p>
              <TextEdit {...(props.edit ? { textarea: true } : {})} url={props.data.url} name="receptionAddress">{detail.receptionAddress}</TextEdit>
            </div>
          </div>
          {props.edit && <DateForm url={props.data.url} field="reception" defaultValue={detail.reception} defaultTimezone={detail.receptionTimezone} />}
        </Wrapper>}

        {(pageActive("STORY") || props.edit) && (currentPage() === "STORY") && <FlatWrapper>
          {(props.data.story.length > 0) && <Story edit={props.edit} data={props.data.story} />}
          {props.edit && <StoryForm url={props.data.url} />}
        </FlatWrapper>}

        {(pageActive("VIDEO") || props.edit) && (currentPage() === "VIDEO") && <Wrapper>
          {detail.video && <div className="relative flex w-full h-full justify-stretch items-center mt-12">
            <ReactPlayer url={detail.video} />
          </div>}
          {props.edit && <VideoForm url={props.data.url} defaultValue={detail.video ?? undefined} />}
        </Wrapper>}

        {(pageActive("GIFT") || props.edit) && (currentPage() === "GIFT") && <Wrapper>
          <div className="w-full h-full flex flex-col justify-center items-stretch mt-12">
            <TextEdit url={props.data.url} name="title6" className="animate-fadeIn font-greatVibes text-4xl font-medium mb-8">{detail.title6}</TextEdit>
            {(props.data.gift.length > 0) && <GiftList gift={props.data.gift} edit={props.edit} bg="bg-red-900/50" fg="text-white" />}
            <TextareaEdit url={props.data.url} name="sentence3" className="px-8 text-sm animate-fadeIn mt-1">{detail.sentence3}</TextareaEdit>
            {props.edit && <GiftForm url={props.data.url} />}
          </div>
        </Wrapper>}

        {(currentPage() === "GREETING") && <Wrapper>
          <div className="w-full h-full flex flex-col justify-center items-stretch mt-12">
            <TextEdit url={props.data.url} name="title7" className="animate-fadeIn font-greatVibes text-4xl font-medium mb-8">{detail.title7}</TextEdit>
            {(props.data.greeting.length > 0) && <GreetingList url={props.data.url} greeting={props.data.greeting} bg="bg-red-900/50" fg="text-white" />}
            <GreetingForm bg="bg-red-900/50" fg="text-white/50" url={props.data.url} />
            <Attribution source="https://www.freepik.com/free-vector/red-cherry-blossom-background_841727.htm" bg="bg-red-900/50" fg="text-white/50" />
            <TextareaEdit url={props.data.url} name="sentence5" className="mt-8 px-8 text-sm animate-fadeIn">{detail.sentence5}</TextareaEdit>
          </div>
          {(props.data.user?.role === "SELLER") && <SellerAttribution data={props.data} />}
        </Wrapper>}

      </div>
    </PhoneBehaviour >
  );
}