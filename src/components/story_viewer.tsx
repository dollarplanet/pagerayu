"use client";

import {InvitationDispatch, InvitationState} from "@/states/invitation_store";
import {hideStory} from "@/states/story_slice";
import Image from "next/image";
import {BiCaretDown} from "react-icons/bi";
import {useDispatch, useSelector} from "react-redux";

export default function StoryViewer() {
  const storyData = useSelector<InvitationState, any>(function(state) {
    return state.storyData;
  });
  const storyVisible = useSelector<InvitationState, boolean>(function(state) {
    return state.storyVisible;
  });
  const dispatch = useDispatch<InvitationDispatch>();

  return (
    <div className={`${storyVisible ? "block" : "hidden"} w-screen h-[100dvh] absolute top-0 bottom-0 right-0 left-0 flex justify-center items-center`}>
      <div className="relative flex flex-col items-center h-[70dvh] w-full max-w-md bg-black/80 shadow-xl shadow-white/20 p-4 z-50 text-white">
        <button className="text-white self-end" onClick={function() {
          return dispatch(hideStory());
        }}>
          <BiCaretDown size={28} />
        </button>
        <p>{storyData?.judul?.value ?? ""}</p>
        <Image width={300} height={300} alt="image" className="grow object-contain w-full" src={storyData?.foto?.value} />
        <p>{storyData?.deskripsi?.value ?? ""}</p>
      </div>

      <div onClick={function() {
        return dispatch(hideStory());
      }} className="absolute top-0 left-0 w-screen h-[100dvh] z-40 bg-black/70" />
    </div>
  );
}
