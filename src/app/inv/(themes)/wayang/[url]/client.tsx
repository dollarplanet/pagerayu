"use client";
import dynamic from "next/dynamic";
import ClickBehaviour from "@/app/inv/cover-behaviour/click-behaviour";
import {MainProps} from "../../main-prop";
import Cover from "./cover";
import Wrapper from "./wrapper";
import {useContext, useEffect} from "react";
import {PageIndexContext} from "@/app/inv/context/page-index-context";
import {GiftFormModalContext} from "@/app/inv/context/gift-form-modal-context";
import {dateRel, dayNameRel, monthAndYearRel, timeOnlyRel} from "@/helpers/date-formatter";
import DateForm from "@/app/inv/components/date-form";
import GreetingForm from "@/app/inv/components/greeting-form";
import Attribution from "@/app/inv/components/attribution";
import BrideWrapper from "./bride-wrapper";

const EditableText = dynamic(() => import("@/app/inv/components/editable-text"));
const EditableTextarea = dynamic(() => import("@/app/inv/components/editable-textarea"));
const BasicText = dynamic(() => import("@/app/inv/components/basic-text"));
const GalleryForm = dynamic(() => import("@/app/inv/components/gallery-form"));
const StoryForm = dynamic(() => import("@/app/inv/components/story-form"));
const GiftForm = dynamic(() => import("@/app/inv/components/gift-form"));
const VideoForm = dynamic(() => import("@/app/inv/components/video-form"));
const Gallery = dynamic(() => import("@/app/inv/components/gallery"));
const Story = dynamic(() => import("@/app/inv/components/story"));
const GiftList = dynamic(() => import("@/app/inv/components/gift-list"));
const GreetingList = dynamic(() => import("@/app/inv/components/greeting-list"));
const ReactPlayer = dynamic(() => import("react-player/youtube"));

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
          <div className="p-4">
            <TextEdit url={props.data.url} className="font-greatVibes text-4xl animate-fadeIn" name="title2">{detail.title2}</TextEdit>
            <div className="h-8" />
            <TextareaEdit url={props.data.url} name="sentence1" className="px-8 text-sm animate-fadeIn">{detail.sentence1}</TextareaEdit>
          </div>
        </Wrapper>}

        {(currentPage() === "MAN") && <BrideWrapper relationKey="title9" bride="man" father={detail.manFather} mother={detail.manMother} name={props.data.man!} relation={detail.title9} photo={detail.manPhoto} url={props.data.url} edit={props.edit} />}
        {(currentPage() === "WOMAN") && <BrideWrapper relationKey="title8" bride="woman" father={detail.womanFather} mother={detail.womanMother} name={props.data.woman!} relation={detail.title8} photo={detail.womanPhoto} url={props.data.url} edit={props.edit} />}

        {/* 
        {(currentPage() === "MAN") && <Wrapper>
          <div className="w-full px-8 flex flex-col items-stretch gap-4 pb-32">
            <div className="w-full flex justify-start items-center gap-4 animate-slideInLeft">
              {detail.ladiesFirst ? womanPhoto : manPhoto}
              {detail.ladiesFirst ? <Woman leftSide /> : <Man leftSide />}
            </div>
            <div className="w-full flex justify-end items-center gap-4 animate-slideInRight">
              {detail.ladiesFirst ? <Man /> : <Woman />}
              {detail.ladiesFirst ? manPhoto : womanPhoto}
            </div>
          </div>
        </Wrapper>} */}

        {(pageActive("GALLERY") || props.edit) && (currentPage() === "GALLERY") && <Wrapper>
          {(props.data.gallery.length > 0) && <Gallery edit={props.edit} data={props.data.gallery} />}
          {props.edit && <GalleryForm url={props.data.url} />}
        </Wrapper>}

        {(currentPage() === "CONTRACT") && <Wrapper>
          <div className="flex w-full h-full items-start justify-center p-8">
            <div className="p-2 border-2 border-red-950 animate-fadeIn m-4">
              <div className="p-8 b border-8 border-red-950 bg-red-950/50">
                <TextEdit url={props.data.url} name="title5" className="font-greatVibes text-4xl font-medium">{detail.title5}</TextEdit>
                <p className="font-medium text-4xl">{dayNameRel(detail.contract, detail.contractTimezone)}</p>
                <p className="font-black text-8xl">{dateRel(detail.contract, detail.contractTimezone)}</p>
                <p className="font-medium text-2xl">{monthAndYearRel(detail.contract, detail.contractTimezone)}</p>
                <p>Pukul {timeOnlyRel(detail.contract, detail.contractTimezone)} {detail.contractTimezone}</p>
                <p className="font-semibold text-lg">Alamat</p>
                <TextEdit {...(props.edit ? {textarea: true} : {})} url={props.data.url} name="contractAddress">{detail.contractAddress}</TextEdit>
              </div>
            </div>
          </div>
          {props.edit && <DateForm url={props.data.url} field="contract" defaultValue={detail.contract} defaultTimezone={detail.contractTimezone} />}
        </Wrapper>}

        {(currentPage() === "RECEPTION") && <Wrapper>
          <div className="flex w-full h-full items-start justify-center p-8">
            <div className="p-2 border-2 border-red-950 animate-fadeIn m-4">
              <div className="p-8 b border-8 border-red-950 bg-red-950/50">
                <TextEdit url={props.data.url} name="title4" className="font-greatVibes text-4xl font-medium">{detail.title4}</TextEdit>
                <p className="font-medium text-4xl">{dayNameRel(detail.reception, detail.receptionTimezone)}</p>
                <p className="font-black text-8xl">{dateRel(detail.reception, detail.receptionTimezone)}</p>
                <p className="font-medium text-2xl">{monthAndYearRel(detail.reception, detail.receptionTimezone)}</p>
                <p>Pukul {timeOnlyRel(detail.reception, detail.receptionTimezone)} {detail.receptionTimezone}</p>
                <p className="font-semibold text-lg">Alamat</p>
                <TextEdit {...(props.edit ? {textarea: true} : {})} url={props.data.url} name="receptionAddress">{detail.receptionAddress}</TextEdit>
              </div>
            </div>
          </div>
          {props.edit && <DateForm url={props.data.url} field="reception" defaultValue={detail.reception} defaultTimezone={detail.receptionTimezone} />}
        </Wrapper>}

        {(pageActive("STORY") || props.edit) && (currentPage() === "STORY") && <Wrapper>
          {(props.data.story.length > 0) && <Story edit={props.edit} data={props.data.story} />}
          {props.edit && <StoryForm url={props.data.url} />}
        </Wrapper>}

        {(pageActive("VIDEO") || props.edit) && (currentPage() === "VIDEO") && <Wrapper>
          {detail.video && <div className="flex w-full justify-stretch pb-32">
            <ReactPlayer url={detail.video} />
          </div>}
          {props.edit && <VideoForm url={props.data.url} defaultValue={detail.video ?? undefined} />}
        </Wrapper>}

        {(pageActive("GIFT") || props.edit) && (currentPage() === "GIFT") && <Wrapper>
          <div className="w-full h-full flex flex-col items-stretch justify-start mt-32">
            <TextEdit url={props.data.url} name="title6" className="animate-fadeIn font-greatVibes text-4xl font-medium mb-8">{detail.title6}</TextEdit>
            {(props.data.gift.length > 0) && <GiftList gift={props.data.gift} edit={props.edit} bg="bg-orange-950/50" fg="text-white" />}
            <TextareaEdit url={props.data.url} name="sentence3" className="px-8 text-sm animate-fadeIn mt-1">{detail.sentence3}</TextareaEdit>
            {props.edit && <GiftForm url={props.data.url} />}
          </div>
        </Wrapper>}

        {(currentPage() === "GREETING") && <Wrapper>
          <div className="w-full h-full flex flex-col items-stretch justify-start mt-32">
            <TextEdit url={props.data.url} name="title7" className="animate-fadeIn font-greatVibes text-4xl font-medium mb-8">{detail.title7}</TextEdit>
            {(props.data.greeting.length > 0) && <GreetingList url={props.data.url} greeting={props.data.greeting} bg="bg-orange-950/50" fg="text-white" />}
            <GreetingForm bg="bg-black/50" fg="text-white/50" url={props.data.url} />
            <Attribution source="https://www.freepik.com/free-vector/wayang-kulit-background_10296853.htm" bg="bg-black/50" fg="text-white/50" />
            <TextareaEdit url={props.data.url} name="sentence5" className="mt-8 px-8 text-sm animate-fadeIn">{detail.sentence5}</TextareaEdit>
          </div>
        </Wrapper>}

      </div>
    </ClickBehaviour >
  );
}