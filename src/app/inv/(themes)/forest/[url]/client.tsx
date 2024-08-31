"use client";
import dynamic from "next/dynamic";
// import Gallery from "@/app/inv/components/gallery";
// import GreetingInput from "@/app/inv/components/greeting-input";
// import GreetingElement from "@/app/inv/components/greeting-element";
// import GiftList from "@/app/inv/components/gift-list";
// import Story from "@/app/inv/components/story";
import ClickBehaviour from "@/app/inv/cover-behaviour/click-behaviour";
import {MainProps} from "../../main-prop";
import Cover from "./cover";
import Wrapper from "./wrapper";
import {useContext, useEffect} from "react";
import {PageIndexContext} from "@/app/inv/context/page-index-context";
import Image from "next/image";
import Gallery from "@/app/inv/components/gallery";
import GalleryForm from "@/app/inv/components/gallery-form";
// import Button from "@/components/button";

const EditableText = dynamic(() => import("@/app/inv/components/editable-text"));
const EditableTextarea = dynamic(() => import("@/app/inv/components/editable-textarea"));
const BasicText = dynamic(() => import("@/app/inv/components/basic-text"));
// const GalleryForm = dynamic(() => import("@/app/inv/components/gallery-form"));
// const StoryForm = dynamic(() => import("@/app/inv/components/story-form"));
const BrideForm = dynamic(() => import("@/app/inv/components/bride-form"));
// const AddGiftForm = dynamic(() => import("@/app/inv/components/add-gift-form"));

export default function(props: MainProps) {
  const detail = props.data.detail;
  const TextEdit = props.edit ? EditableText : BasicText;
  const TextareaEdit = props.edit ? EditableTextarea : BasicText;
  const {page, maxPage} = useContext(PageIndexContext)!;

  useEffect(() => {
    maxPage.current = 5;
  }, []);

  return (
    <ClickBehaviour Cover={() => <Cover {...props} />}>
      <div className="font-albert flex flex-col items-stretch leading-8 w-full h-full text-center">

        {((page == 1) || (page == 0)) && <Wrapper>
          <div>
            <TextEdit url={props.data.url} className="font-greatVibes text-4xl animate-fadeIn" name="title2">{detail?.title2}</TextEdit>
            <div className="h-8" />
            <TextareaEdit url={props.data.url} name="sentence1" className="px-8 text-sm animate-fadeIn">{detail?.sentence1}</TextareaEdit>
          </div>
        </Wrapper>}

        {(page == 2) && <Wrapper>
          <div className="w-full px-8 flex flex-col items-stretch gap-8">
            <div className="w-full flex justify-start items-center gap-4 animate-slideInLeft">
              <div className="relative w-28 h-28 max-w-28 max-h-28 animate-fadeIn">
                {props.edit && <BrideForm url={props.data.url} bride="woman" />}
                <Image onDragStart={e => e.preventDefault()} src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + detail!.womanPhoto} alt="image1" className="w-28 h-28 max-w-28 max-h-28 object-cover rounded-full overflow-clip" width={0} height={0} />
              </div>
              <div className="flex-1 flex-col items-start text-start">
                <p className="font-greatVibes text-3xl font-semibold">{props.data.woman}</p>
                <TextEdit leftSide url={props.data.url} name="title8" className="h-5 text-xs">{detail?.title8}</TextEdit>
                <TextEdit leftSide url={props.data.url} name="womanFather" className="h-5 text-sm font-medium" >{detail?.womanFather}</TextEdit>
                <TextEdit leftSide url={props.data.url} name="womanMother" className="h-5 text-sm font-medium" >{detail?.womanMother}</TextEdit>
              </div>
            </div>

            <div className="self-center text-6xl font-greatVibes animate-fadeIn">
              <p className="animate-shakeRotate">&</p>
            </div>

            <div className="w-full flex justify-end items-center gap-4 animate-slideInRight">
              <div className="flex-1 flex-col items-end text-end">
                <p className="font-greatVibes text-3xl font-semibold">{props.data.man}</p>
                <TextEdit url={props.data.url} name="title9" className="h-5 text-xs">{detail?.title9}</TextEdit>
                <TextEdit url={props.data.url} name="manFather" className="h-5 text-sm font-medium" >{detail?.manFather}</TextEdit>
                <TextEdit url={props.data.url} name="manMother" className="h-5 text-sm font-medium" >{detail?.manMother}</TextEdit>
              </div>
              <div className="relative w-28 h-28 max-w-28 max-h-28 animate-fadeIn">
                {props.edit && <BrideForm url={props.data.url} bride="man" />}
                <Image onDragStart={e => e.preventDefault()} src={process.env.NEXT_PUBLIC_PHOTO_BASEURL + detail!.manPhoto} alt="image1" className="w-28 h-28 max-w-28 max-h-28 object-cover rounded-full overflow-clip" width={0} height={0} />
              </div>
            </div>
          </div>
        </Wrapper>}

        {(page == 3) && <Wrapper>
          <Gallery edit={props.edit} data={props.data.gallery} />
          {props.edit && <GalleryForm url={props.data.url} />}
        </Wrapper>}

        {(page == 4) && <Wrapper>
          <div>
            4
            <TextEdit url={props.data.url} className="font-greatVibes text-4xl animate-fadeIn" name="title1">{detail?.title2}</TextEdit>
            <div className="h-8" />
            <TextareaEdit url={props.data.url} name="sentence1" className="px-8 text-sm animate-fadeIn">{detail?.sentence1}</TextareaEdit>
          </div>
        </Wrapper>}

        {(page == 5) && <Wrapper>
          <div>
            5
            <TextEdit url={props.data.url} className="font-greatVibes text-4xl animate-fadeIn" name="title1">{detail?.title2}</TextEdit>
            <div className="h-8" />
            <TextareaEdit url={props.data.url} name="sentence1" className="px-8 text-sm animate-fadeIn">{detail?.sentence1}</TextareaEdit>
          </div>
        </Wrapper>}

      </div>
    </ClickBehaviour >
  );
}