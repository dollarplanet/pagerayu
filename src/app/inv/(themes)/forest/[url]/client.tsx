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
// import Button from "@/components/button";

const EditableText = dynamic(() => import("@/app/inv/components/editable-text"));
const EditableTextarea = dynamic(() => import("@/app/inv/components/editable-textarea"));
const BasicText = dynamic(() => import("@/app/inv/components/basic-text"));
// const GalleryForm = dynamic(() => import("@/app/inv/components/gallery-form"));
// const StoryForm = dynamic(() => import("@/app/inv/components/story-form"));
// const BridePhotoForm = dynamic(() => import("@/app/inv/components/bride-photo-form"));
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
            1
            <TextEdit url={props.data.url} className="font-greatVibes text-4xl animate-fadeIn" name="title1">{detail?.title2}</TextEdit>
            <div className="h-8" />
            <TextareaEdit url={props.data.url} name="sentence1" className="px-8 text-sm animate-fadeIn">{detail?.sentence1}</TextareaEdit>
          </div>
        </Wrapper>}

        {(page == 2) && <Wrapper>
          <div>
            2
            <TextEdit url={props.data.url} className="font-greatVibes text-4xl animate-fadeIn" name="title1">{detail?.title2}</TextEdit>
            <div className="h-8" />
            <TextareaEdit url={props.data.url} name="sentence1" className="px-8 text-sm animate-fadeIn">{detail?.sentence1}</TextareaEdit>
          </div>
        </Wrapper>}

        {(page == 3) && <Wrapper>
          <div>
            3
            <TextEdit url={props.data.url} className="font-greatVibes text-4xl animate-fadeIn" name="title1">{detail?.title2}</TextEdit>
            <div className="h-8" />
            <TextareaEdit url={props.data.url} name="sentence1" className="px-8 text-sm animate-fadeIn">{detail?.sentence1}</TextareaEdit>
          </div>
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
    </ClickBehaviour>
  );
}