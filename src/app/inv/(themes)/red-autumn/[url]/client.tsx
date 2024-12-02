"use client";
import dynamic from "next/dynamic";
import { MainProps } from "../../main-prop";
import { Cover } from "./cover";
import { Wrapper } from "./wrapper";
import { useContext, useEffect } from "react";
import { PageIndexContext } from "@/app/inv/context/page-index-context";
import Image from "next/image";
import { GiftFormModalContext } from "@/app/inv/context/gift-form-modal-context";
import { dateRel, dayNameRel, monthAndYearRel, timeOnlyRel } from "@/helpers/date-formatter";
import { DateForm } from "@/app/inv/components/date-form";
import { GreetingForm } from "@/app/inv/components/greeting-form";
import { Attribution } from "@/app/inv/components/attribution";
import { BrideWrapper } from "./bride-wrapper";
import { PhoneBehaviour } from "@/app/inv/cover-behaviour/phone-behaviour";
import { Background } from "./background";
import { FlatWrapper } from "./flat-wrapper";
import { BrideContainer } from "./bride-container";
import { FlatWrapper2 } from "./flat-wrapper-2";

const EditableText = dynamic(() => import("@/app/inv/components/editable-text").then(mod => mod.EditableText), { ssr: false });
const EditableTextarea = dynamic(() => import("@/app/inv/components/editable-textarea").then(mod => mod.EditableTextarea), { ssr: false });
const BasicText = dynamic(() => import("@/app/inv/components/basic-text").then(mod => mod.BasicText), { ssr: false });
const GalleryForm = dynamic(() => import("@/app/inv/components/gallery-form").then(mod => mod.GalleryForm), { ssr: false });
const StoryForm = dynamic(() => import("@/app/inv/components/story-form").then(mod => mod.StoryForm), { ssr: false });
const BrideForm = dynamic(() => import("@/app/inv/components/bride-form").then(mod => mod.BrideForm), { ssr: false });
const GiftForm = dynamic(() => import("@/app/inv/components/gift-form").then(mod => mod.GiftForm), { ssr: false });
const VideoForm = dynamic(() => import("@/app/inv/components/video-form").then(mod => mod.VideoForm), { ssr: false });
const Gallery = dynamic(() => import("@/app/inv/components/gallery").then(mod => mod.Gallery), { ssr: false });
const Story = dynamic(() => import("@/app/inv/components/story").then(mod => mod.Story), { ssr: false });
const GiftList = dynamic(() => import("@/app/inv/components/gift-list").then(mod => mod.GiftList), { ssr: false });
const GreetingList = dynamic(() => import("@/app/inv/components/greeting-list").then(mod => mod.GreetingList), { ssr: false });
const SellerAttribution = dynamic(() => import("@/app/inv/components/seller-attribution").then(mod => mod.SellerAttribution), { ssr: false });
const ReactPlayer = dynamic(() => import("react-player/youtube"), { ssr: false });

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
    <PhoneBehaviour Background={Background} bg="bg-gradient-to-b from-[#330011] to-[#53001C]" navBg="bg-pink-950/50" navFg="text-white/50" url={props.data.url} data={props.data} edit={props.edit} Cover={() => <Cover {...props} />}>
      <div className="font-albert flex flex-col items-stretch leading-8 w-full h-full text-center">

        {(currentPage() === "OPENING") && <Wrapper>
          <div className="p-4">
            <TextEdit url={props.data.url} className="font-kalnia text-2xl animate-fadeIn" name="title2">{detail.title2}</TextEdit>
            <div className="h-8" />
            <TextareaEdit url={props.data.url} name="sentence1" className="px-8 text-sm animate-fadeIn">{detail.sentence1}</TextareaEdit>
          </div>
        </Wrapper>}

        {(currentPage() === "MAN") && <BrideContainer>
          <BrideWrapper>
            {detail.manPhoto && <Image onDragStart={e => e.preventDefault()} fill alt="image" className="object-cover object-center" src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + detail.manPhoto} />}
          </BrideWrapper>

          <div className="flex flex-col mt-8 items-center animate-fadeIn">
            <p className="font-kalnia text-xl font-semibold">{props.data.man}</p>
            <TextEdit url={props.data.url} name="title9" className="h-5 text-xs">{detail.title9}</TextEdit>
            <TextEdit url={props.data.url} name="manFather" className="h-5 text-sm font-medium" >{detail.manFather}</TextEdit>
            <TextEdit url={props.data.url} name="manMother" className="h-5 text-sm font-medium" >{detail.manMother}</TextEdit>
          </div>

          {props.edit && <BrideForm url={props.data.url} bride="man" />}
        </BrideContainer>}

        {(currentPage() === "WOMAN") && <BrideContainer>
          <BrideWrapper>
            {detail.womanPhoto && <Image onDragStart={e => e.preventDefault()} fill alt="image" className="object-cover object-center" src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + detail.womanPhoto} />}
          </BrideWrapper>

          <div className="flex flex-col mt-8 items-center animate-fadeIn">
            <p className="font-kalnia text-xl font-semibold">{props.data.woman}</p>
            <TextEdit url={props.data.url} name="title8" className="h-5 text-xs">{detail.title8}</TextEdit>
            <TextEdit url={props.data.url} name="womanFather" className="h-5 text-sm font-medium" >{detail.womanFather}</TextEdit>
            <TextEdit url={props.data.url} name="womanMother" className="h-5 text-sm font-medium" >{detail.womanMother}</TextEdit>
          </div>

          {props.edit && <BrideForm url={props.data.url} bride="woman" />}
        </BrideContainer>}

        {(pageActive("GALLERY") || props.edit) && (currentPage() === "GALLERY") && <FlatWrapper>
          {(props.data.gallery.length > 0) && <Gallery edit={props.edit} data={props.data.gallery} />}
          {props.edit && <GalleryForm url={props.data.url} />}
        </FlatWrapper>}

        {(currentPage() === "CONTRACT") && <Wrapper>
          <div className="w-full h-full relative flex items-center justify-center">
            <div className="absolute animate-slideInBottom top-4 left-2 p-20% box-border bg-[#B69064]/5 blur rounded-full overflow-clip" />
            <div className="absolute animate-slideInLeft top-52 right-8 p-15% box-border bg-[#B69064]/5 blur-lg rounded-full overflow-clip" />
            <div className="absolute animate-slideInTop3 top-2 right-1 p-15% box-border bg-[#B69064]/5 blur backdrop-blur rounded-full overflow-clip" />
            <div className="absolute animate-slideInLeft bottom-1 left-32 p-10% box-border bg-[#B69064]/5 blur backdrop-blur rounded-full overflow-clip" />
            <div className="absolute animate-slideInTop4 top-24 left-2 p-5% box-border bg-[#B69064]/5 blur-sm backdrop-blur rounded-full overflow-clip" />
            <div className="absolute animate-slideInBottom2 bottom-48 right-4 w-4 h-4 box-border bg-[#B69064]/5 blur-sm rounded-full overflow-clip" />

            <div className="relative animate-fadeIn top-0 left-0 flex items-start justify-center p-4">
              <div className="p-8 py-16 text-[#750027] bg-transparent">
                <TextEdit url={props.data.url} name="title5" className="font-kalnia text-2xl font-medium">{detail.title5}</TextEdit>
                <p className="font-medium text-4xl">{dayNameRel(detail.contract, detail.contractTimezone)}</p>
                <p className="font-black text-8xl">{dateRel(detail.contract, detail.contractTimezone)}</p>
                <p className="font-medium text-2xl">{monthAndYearRel(detail.contract, detail.contractTimezone)}</p>
                <p>Pukul {timeOnlyRel(detail.contract, detail.contractTimezone)} {detail.contractTimezone}</p>
                <hr className="border-1 border-[#750027] my-4" />
                <p className="font-semibold text-lg">Alamat</p>
                <TextEdit {...(props.edit ? { textarea: true } : {})} url={props.data.url} name="contractAddress">{detail.contractAddress}</TextEdit>
              </div>
            </div>
          </div>
          {props.edit && <DateForm url={props.data.url} field="contract" defaultValue={detail.contract} defaultTimezone={detail.contractTimezone} />}
        </Wrapper>}

        {(currentPage() === "RECEPTION") && <Wrapper>
          <div className="w-full h-full relative flex items-center justify-center">
            <div className="absolute animate-slideInBottom top-4 left-2 p-20% box-border bg-[#B69064]/5 blur rounded-full overflow-clip" />
            <div className="absolute animate-slideInLeft top-52 right-8 p-15% box-border bg-[#B69064]/5 blur-lg rounded-full overflow-clip" />
            <div className="absolute animate-slideInTop3 top-2 right-1 p-15% box-border bg-[#B69064]/5 blur backdrop-blur rounded-full overflow-clip" />
            <div className="absolute animate-slideInLeft bottom-1 left-32 p-10% box-border bg-[#B69064]/5 blur backdrop-blur rounded-full overflow-clip" />
            <div className="absolute animate-slideInTop4 top-24 left-2 p-5% box-border bg-[#B69064]/5 blur-sm backdrop-blur rounded-full overflow-clip" />
            <div className="absolute animate-slideInBottom2 bottom-48 right-4 w-4 h-4 box-border bg-[#B69064]/5 blur-sm rounded-full overflow-clip" />

            <div className="relative animate-fadeIn top-0 left-0 flex items-start justify-center p-4">
              <div className="p-8 py-16 text-[#750027] bg-transparent">
                <TextEdit url={props.data.url} name="title4" className="font-kalnia text-2xl font-medium">{detail.title4}</TextEdit>
                <p className="font-medium text-4xl">{dayNameRel(detail.reception, detail.receptionTimezone)}</p>
                <p className="font-black text-8xl">{dateRel(detail.reception, detail.receptionTimezone)}</p>
                <p className="font-medium text-2xl">{monthAndYearRel(detail.reception, detail.receptionTimezone)}</p>
                <p>Pukul {timeOnlyRel(detail.reception, detail.receptionTimezone)} {detail.receptionTimezone}</p>
                <hr className="border-1 border-[#750027] my-4" />
                <p className="font-semibold text-lg">Alamat</p>
                <TextEdit {...(props.edit ? { textarea: true } : {})} url={props.data.url} name="receptionAddress">{detail.receptionAddress}</TextEdit>
              </div>
            </div>
          </div>
          {props.edit && <DateForm url={props.data.url} field="reception" defaultValue={detail.reception} defaultTimezone={detail.receptionTimezone} />}
        </Wrapper>}

        {(pageActive("STORY") || props.edit) && (currentPage() === "STORY") && <FlatWrapper>
          {(props.data.story.length > 0) && <Story edit={props.edit} data={props.data.story} />}
          {props.edit && <StoryForm url={props.data.url} />}
        </FlatWrapper>}

        {(pageActive("VIDEO") || props.edit) && (currentPage() === "VIDEO") && <FlatWrapper>
          {detail.video && <div className="realtive z-10 flex w-full h-full justify-center items-center">
            <ReactPlayer url={detail.video} />
          </div>}
          {props.edit && <VideoForm url={props.data.url} defaultValue={detail.video ?? undefined} />}
        </FlatWrapper>}

        {(pageActive("GIFT") || props.edit) && (currentPage() === "GIFT") && <FlatWrapper2>
          <div className="w-full h-full flex flex-col items-stretch justify-center">
            <TextEdit url={props.data.url} name="title6" className="animate-fadeIn font-kalnia text-2xl font-medium mb-8">{detail.title6}</TextEdit>
            {(props.data.gift.length > 0) && <GiftList gift={props.data.gift} edit={props.edit} bg="bg-pink-950/50" fg="text-white" />}
            <TextareaEdit url={props.data.url} name="sentence3" className="px-8 text-sm animate-fadeIn mt-1">{detail.sentence3}</TextareaEdit>
            {props.edit && <GiftForm url={props.data.url} />}
          </div>
        </FlatWrapper2>}

        {(currentPage() === "GREETING") && <FlatWrapper2>
          <div className="w-full h-full flex flex-col items-stretch justify-center">
            <TextEdit url={props.data.url} name="title7" className="animate-fadeIn font-kalnia text-2xl font-medium mb-8">{detail.title7}</TextEdit>
            {(props.data.greeting.length > 0) && <GreetingList url={props.data.url} greeting={props.data.greeting} bg="bg-pink-950/50" fg="text-white" />}
            <GreetingForm bg="bg-pink-950/50" fg="text-white/50" url={props.data.url} />
            <Attribution source="https://www.freepik.com/free-vector/red-3d-style-mid-autumn-festival-poster-design_30519444.htm" bg="bg-pink-950/50" fg="text-white/50" />
            <TextareaEdit url={props.data.url} name="sentence5" className="mt-8 px-8 text-sm animate-fadeIn">{detail.sentence5}</TextareaEdit>
          </div>

          {(props.data.user?.role === "SELLER") && <SellerAttribution data={props.data} />}
        </FlatWrapper2>}

      </div>
    </PhoneBehaviour >
  );
}