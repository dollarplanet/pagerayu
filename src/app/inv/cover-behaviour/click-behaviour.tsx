"use client";

import IconButton from "@/components/icon-button";
import {PiBirdDuotone, PiBirdFill, PiChatCircleDotsDuotone, PiChatCircleDotsFill, PiConfettiDuotone, PiConfettiFill, PiEnvelopeDuotone, PiEnvelopeFill, PiGiftDuotone, PiGiftFill, PiHandshakeDuotone, PiHandshakeFill, PiHeartDuotone, PiHeartFill, PiImageDuotone, PiImageFill, PiShareFatDuotone, PiSpadeDuotone, PiSpadeFill, PiVideoDuotone, PiVideoFill, } from "react-icons/pi";
import Snow from "../components/snow";
import {useContext, useEffect, useState} from "react";
import {PageIndexContext, PageType} from "../context/page-index-context";
import {FullInvitation} from "../actions/get-full-invitation-action";
import dynamic from "next/dynamic";
import {ShareModalContext} from "../context/share-modal-context";
import {useStopwatch} from "react-timer-hook";

const MusicPlayer = dynamic(() => import("../components/music-player"), {ssr: false});

type Props = {
  children: React.ReactNode;
  edit?: boolean;
  data: FullInvitation;
  url: string;
  Cover: () => React.ReactNode;
  navBg: string;
  navFg: string;
}

export default function(props: Props) {
  const {currentPage, setPageIndex, indexOfPage, pageActive, setPages, pages, isLast, isFirst} = useContext(PageIndexContext)!;
  const {openModal: share} = useContext(ShareModalContext)!;
  const [navShow, setNavShow] = useState(false);
  const {start, reset, seconds, pause} = useStopwatch();

  useEffect(() => {
    if (seconds >= 5) {
      pause();
      reset();
      setNavShow(false);
    }
  }, [seconds]);

  useEffect(() => {
    if (isLast || isFirst) {
      setNavShow(true);
      start();
    }
  }, [isLast, isFirst]);  

  useEffect(() => {
    const pages = [
      "COVER",
      "OPENING",
      "MAN",
      "WOMAN",
      "CONTRACT",
      "RECEPTION",
      "GREETING",
    ] as PageType[];

    if((props.data.gallery.length > 0) || props.edit) [
      pages.splice(pages.indexOf("WOMAN") + 1, 0, "GALLERY")
    ];

    if((props.data.story.length > 0) || props.edit) [
      pages.splice(pages.indexOf("RECEPTION") + 1, 0, "STORY")
    ];

    if(props.data.detail?.video || props.edit) [
      pages.splice(pages.indexOf("GREETING"), 0, "VIDEO")
    ];

    if((props.data.gift.length > 0) || props.edit) [
      pages.splice(pages.indexOf("GREETING") + 1, 0, "GIFT")
    ];

    setPages(pages);
  }, []);

  const copyShareText = async () => {
    share({
      url: props.url,
      shareProps: {
        contractTitle: props.data.detail!.title5,
        contract: props.data.detail!.contract,
        man: props.data.man ?? "",
        woman: props.data.woman ?? "",
        url: props.url,
        contractTimezone: props.data.detail!.contractTimezone,
      }
    });
  };

  const iconClassname = (selected: boolean) => {
    return `!h-8 !w-8 !p-2 cursor-pointer !rounded-full transition-all ${props.navFg} ${selected && props.navBg}`;
  };

  const navigatorMap = {
    OPENING: <IconButton className={iconClassname(currentPage() == "OPENING")} onClick={() => {reset(); setPageIndex(indexOfPage("OPENING"));}}>{(currentPage() === "OPENING") ? <PiEnvelopeFill size={16} /> : <PiEnvelopeDuotone size={16} />}</IconButton>,
    MAN: <IconButton className={iconClassname(currentPage() == "MAN")} onClick={() => {reset(); setPageIndex(indexOfPage("MAN"));}}>{(currentPage() === "MAN") ? <PiSpadeFill size={16} /> : <PiSpadeDuotone size={16} />}</IconButton>,
    WOMAN: <IconButton className={iconClassname(currentPage() == "WOMAN")} onClick={() => {reset(); setPageIndex(indexOfPage("WOMAN"));}}>{(currentPage() === "WOMAN") ? <PiHeartFill size={16} /> : <PiHeartDuotone size={16} />}</IconButton>,
    GALLERY: <div>{(pageActive("GALLERY") || props.edit) && <IconButton className={iconClassname(currentPage() == "GALLERY")} onClick={() => {reset(); setPageIndex(indexOfPage("GALLERY"));}}>{(currentPage() === "GALLERY") ? <PiImageFill size={16} /> : <PiImageDuotone size={16} />}</IconButton>}</div>,
    CONTRACT: <IconButton className={iconClassname(currentPage() == "CONTRACT")} onClick={() => {reset(); setPageIndex(indexOfPage("CONTRACT"));}}>{(currentPage() === "CONTRACT") ? <PiHandshakeFill size={16} /> : <PiHandshakeDuotone size={16} />}</IconButton>,
    RECEPTION: <IconButton className={iconClassname(currentPage() == "RECEPTION")} onClick={() => {reset(); setPageIndex(indexOfPage("RECEPTION"));}}>{(currentPage() === "RECEPTION") ? <PiConfettiFill size={16} /> : <PiConfettiDuotone size={16} />}</IconButton>,
    STORY: <div>{(pageActive("STORY") || props.edit) && <IconButton className={iconClassname(currentPage() == "STORY")} onClick={() => {reset(); setPageIndex(indexOfPage("STORY"));}}>{(currentPage() === "STORY") ? <PiBirdFill size={16} /> : <PiBirdDuotone size={16} />}</IconButton>}</div>,
    VIDEO: <div>{(pageActive("VIDEO") || props.edit) && <IconButton className={iconClassname(currentPage() == "VIDEO")} onClick={() => {reset(); setPageIndex(indexOfPage("VIDEO"));}}>{(currentPage() === "VIDEO") ? <PiVideoFill size={16} /> : <PiVideoDuotone size={16} />}</IconButton>}</div>,
    GIFT: <div>{(pageActive("GIFT") || props.edit) && <IconButton className={iconClassname(currentPage() == "GIFT")} onClick={() => {reset(); setPageIndex(indexOfPage("GIFT"));}}>{(currentPage() === "GIFT") ? <PiGiftFill size={16} /> : <PiGiftDuotone size={16} />}</IconButton>}</div>,
    GREETING: <div> <IconButton className={iconClassname(currentPage() == "GREETING")} onClick={() => {reset(); setPageIndex(indexOfPage("GREETING"));}}>{(currentPage() === "GREETING") ? <PiChatCircleDotsFill size={16} /> : <PiChatCircleDotsDuotone size={16} />}</IconButton></div>,
  } as {[key in PageType]: React.ReactNode};

  return (
    <div className="flex h-view relative bg-white">
      <div className={`transition-all duration-[2s] ${(currentPage() != "COVER") && "-mt-[3000px]"} md:mt-0 overflow-clip h-full w-full flex-1 fixed md:relative top-0 left-0 z-50`}>
        <props.Cover />
        <div className={`${(currentPage() != "COVER") && "hidden"} md:block fixed h-full w-full z-[100]`}>
          <Snow />
        </div>
      </div>
      <div className={`transition-all duration-[0.5s] relative bg-white h-view scroll-auto snap-mandatory snap-y w-full overflow-y-auto no-bar overflow-x-clip md:${(currentPage() != "COVER") ? "w-[500px]" : "w-0"} md:z-50 overflow-clip`}>
        <div className={`transition-all duration-[1s] fixed bottom-2 md:bottom-[unset] md:top-8 right-2 md:right-[510px] ${(currentPage() != "COVER") ? "opacity-100" : "opacity-0"} z-30 flex flex-col md:flex-col-reverse items-end gap-3`} >
          <IconButton onClick={copyShareText} className={`!rounded-full ${props.navBg} ${props.navFg} backdrop-blur !min-h-8 !min-w-8 !max-h-8 !max-w-8`}><PiShareFatDuotone className="w-full" /></IconButton>
          <MusicPlayer url={props.url} edit={props.edit} music={props.data.detail!.music} />
        </div>

        <div className={`transition-all duration-[1s] fixed z-30 bottom-2 ${navShow ? "left-2" : "-left-32"} md:left-[unset] h-auto w-9 p-0.5 flex-col rounded-full backdrop-blur shadow-md md:right-[510px] ${(currentPage() != "COVER") ? "opacity-100" : "opacity-0"} ${props.navBg}`}>
          {pages.map((page, index) => (
            <div key={index}>
              {navigatorMap[page]}
            </div>
          ))}
        </div>

        {!navShow && <div onClick={() => {
          setNavShow(true);
          start();
        }} className="fixed z-30 bottom-0 left-0 h-view w-24 md:hidden" />
}
        <div>
          {props.children}
        </div>
      </div>
    </div>
  );
}