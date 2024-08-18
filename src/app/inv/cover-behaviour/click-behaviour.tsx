"use client";

import IconButton from "@/components/icon-button";
import Image from "next/image";
import {BiGift, BiHeart, BiMap, BiMusic, BiNote, BiPhotoAlbum} from "react-icons/bi";
import Snow from "../components/snow";
import Link from "next/link";
import {NavigatorContext} from "../context/navigator-context";
import {useContext} from "react";

type Props = {
  children: React.ReactNode;
  Cover: () => React.ReactNode;
}

export default function({children, Cover}: Props) {
  const {sec1, sec2} = useContext(NavigatorContext)!;

  const navigatorClass = " transition-all duration-500 rounded-full text-center h-6 flex items-center justify-center min-h-8 px-2 text-xl font-semibold ";

  return (
      <div className="flex h-view relative">
        {/* <div className="hidden md:block w-full md:w-0 h-full flex-1">
          <Cover />
        </div> */}
        <input id="cover-checkbox" type="checkbox" className="hidden peer" />
        <div className="transition-all duration-[2s] mt-0 peer-checked:-mt-[1000px] md:peer-checked:mt-0 peer-checked:[&>*:last-child]:hidden md:peer-checked:[&>*:last-child]:block overflow-clip h-full w-full flex-1 fixed md:relative top-0 left-0 z-50">
          <Cover />
          <div className="fixed h-full w-full z-[100]">
            <Snow />
          </div>
        </div>
        <div className="relative bg-white h-view scroll-auto snap-mandatory snap-y w-full overflow-y-auto no-bar overflow-x-clip md:w-[500px] overflow-clip md:z-[100]">
          <div className="flex flex-col fixed bottom-0 right-0 md:right-[500px] p-4 w-full md:w-20 md:h-view z-30 items-end gap-1">
            <div className="relative flex justify-center items-center rounded-full bg-gray-100 shadow-md shadow-white w-10 h-10">
              <Image src="/image/vinyl.png" alt="cover" fill className="object-cover animate-shakeSpin" />
              <div className="absolute -top-1 -left-1 text-white rounded-full p-0.5 bg-red-500 animate-heartbeat shadow-md">
                <BiMusic />
              </div>
            </div>
            <div className="flex-1" />
            <div className="relative flex items-center justify-center h-10 w-auto md:h-auto md:w-10 flex-row md:flex-col rounded-full bg-gray-100 shadow-md px-1 py-0 md:px-0 md:py-1">
              <Link href="#sec1" className={navigatorClass + ((sec1.value && !sec2.value) ? "bg-green-900/30" : "bg-transparent")}>
                <BiHeart size={16} />
              </Link>
              <Link href="#sec2" className={navigatorClass + ((sec2.value && !sec1.value) ? "bg-green-900/30" : "bg-transparent")}>
                <BiPhotoAlbum size={16} />
              </Link>
              <IconButton><BiGift size={16} /></IconButton>
              <IconButton><BiMap size={16} /></IconButton>
              <IconButton><BiNote size={16} /></IconButton>
              <IconButton><BiNote size={16} /></IconButton>
              <IconButton><BiNote size={16} /></IconButton>
              <IconButton><BiNote size={16} /></IconButton>
              <IconButton><BiNote size={16} /></IconButton>
            </div>
          </div>
          <div>
            {children}
          </div>
        </div>
      </div>
  );
}