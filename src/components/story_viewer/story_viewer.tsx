"use client";

import Image from "next/image";
import {BiCaretDown} from "react-icons/bi";
import {StoryStore, useStoryData as useStoryDataDI} from "@/states/story_state";

type Props = {
  useStoryData?: () => StoryStore
};

export default function StoryViewer({useStoryData = useStoryDataDI}: Props) {
  const {data, hide, showed} = useStoryData();

  return (
    <div className={`${showed ? "block" : "hidden"} w-screen h-[100dvh] absolute top-0 bottom-0 right-0 left-0 flex justify-center items-center`}>
      <div className="relative flex flex-col items-center h-[70dvh] w-full max-w-md bg-black/80 shadow-xl shadow-white/20 p-4 z-50 text-white">
        <button className="text-white self-end" onClick={function() {
          return hide?.();
        }}>
          <BiCaretDown size={28} />
        </button>
        <p>{data?.forms?.judul?.value ?? ""}</p>
        <Image width={300} height={300} alt="image" className="grow object-contain w-full" src={data?.forms?.foto?.value ?? ""} />
        <p>{data?.forms?.deskripsi?.value ?? ""}</p>
      </div>

      <div onClick={function() {
        return hide?.();
      }} className="absolute top-0 left-0 w-screen h-[100dvh] z-40 bg-black/70" />
    </div>
  );
}
