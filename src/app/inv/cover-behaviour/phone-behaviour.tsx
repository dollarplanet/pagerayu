"use client";

import { IconButton } from "@/components/icon-button";
import { PiBirdDuotone, PiBirdFill, PiChatCircleDotsDuotone, PiChatCircleDotsFill, PiConfettiDuotone, PiConfettiFill, PiEnvelopeDuotone, PiEnvelopeFill, PiGiftDuotone, PiGiftFill, PiHandshakeDuotone, PiHandshakeFill, PiHeartDuotone, PiHeartFill, PiImageDuotone, PiImageFill, PiShareFatDuotone, PiSpadeDuotone, PiSpadeFill, PiVideoDuotone, PiVideoFill, } from "react-icons/pi";
import { Fragment, useContext, useEffect, useState } from "react";
import { PageIndexContext, PageType } from "../context/page-index-context";
import { FullInvitation } from "../actions/get-full-invitation-action";
import dynamic from "next/dynamic";
import { ShareModalContext } from "../context/share-modal-context";
import { useStopwatch } from "react-timer-hook";

const MusicPlayer = dynamic(() => import("../components/music-player").then((mod) => mod.MusicPlayer), { ssr: false });

type Props = {
  children: React.ReactNode;
  edit?: boolean;
  data: FullInvitation;
  url: string;
  Cover: () => React.ReactNode;
  Background?: () => React.ReactNode;
  navBg: string;
  navFg: string;
  bg: string;
}

const EditContextProvider = dynamic(() => import("./edit-context-provider").then((mod) => mod.EditContextProvider), { ssr: false });

export function PhoneBehaviour(props: Props) {
  const { currentPage, setPageIndex, indexOfPage, pageActive, setPages, pages } = useContext(PageIndexContext)!;
  const { openModal: share } = useContext(ShareModalContext)!;
  const [navShow, setNavShow] = useState(false);
  const { start, reset, seconds, pause } = useStopwatch();
  const EditContextProviderComponent = props.edit ? EditContextProvider : Fragment;

  useEffect(() => {
    if ((seconds >= 5) && (currentPage() === "STORY")) {
      pause();
      reset();
      setNavShow(false);
    } else if (currentPage() !== "STORY") {
      setNavShow(true);
      pause();
      reset();
    }
  }, [seconds, currentPage]);

  useEffect(() => {
    if (currentPage() === "STORY") {
      setNavShow(false);
    } else {
      setNavShow(true);
    }
  }, [currentPage]);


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

    if ((props.data.gallery.length > 0) || props.edit) [
      pages.splice(pages.indexOf("WOMAN") + 1, 0, "GALLERY")
    ];

    if ((props.data.story.length > 0) || props.edit) [
      pages.splice(pages.indexOf("RECEPTION") + 1, 0, "STORY")
    ];

    if (props.data.detail?.video || props.edit) [
      pages.splice(pages.indexOf("GREETING"), 0, "VIDEO")
    ];

    if ((props.data.gift.length > 0) || props.edit) [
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
    OPENING: <IconButton className={iconClassname(currentPage() === "OPENING")} onClick={() => { setPageIndex(indexOfPage("OPENING")); }}>{(currentPage() === "OPENING") ? <PiEnvelopeFill size={16} /> : <PiEnvelopeDuotone size={16} />}</IconButton>,
    MAN: <IconButton className={iconClassname(currentPage() === "MAN")} onClick={() => { setPageIndex(indexOfPage("MAN")); }}>{(currentPage() === "MAN") ? <PiSpadeFill size={16} /> : <PiSpadeDuotone size={16} />}</IconButton>,
    WOMAN: <IconButton className={iconClassname(currentPage() === "WOMAN")} onClick={() => { setPageIndex(indexOfPage("WOMAN")); }}>{(currentPage() === "WOMAN") ? <PiHeartFill size={16} /> : <PiHeartDuotone size={16} />}</IconButton>,
    GALLERY: <div>{(pageActive("GALLERY") || props.edit) && <IconButton className={iconClassname(currentPage() === "GALLERY")} onClick={() => { setPageIndex(indexOfPage("GALLERY")); }}>{(currentPage() === "GALLERY") ? <PiImageFill size={16} /> : <PiImageDuotone size={16} />}</IconButton>}</div>,
    CONTRACT: <IconButton className={iconClassname(currentPage() === "CONTRACT")} onClick={() => { setPageIndex(indexOfPage("CONTRACT")); }}>{(currentPage() === "CONTRACT") ? <PiHandshakeFill size={16} /> : <PiHandshakeDuotone size={16} />}</IconButton>,
    RECEPTION: <IconButton className={iconClassname(currentPage() === "RECEPTION")} onClick={() => { setPageIndex(indexOfPage("RECEPTION")); }}>{(currentPage() === "RECEPTION") ? <PiConfettiFill size={16} /> : <PiConfettiDuotone size={16} />}</IconButton>,
    STORY: <div>{(pageActive("STORY") || props.edit) && <IconButton className={iconClassname(currentPage() === "STORY")} onClick={() => { setPageIndex(indexOfPage("STORY")); }}>{(currentPage() === "STORY") ? <PiBirdFill size={16} /> : <PiBirdDuotone size={16} />}</IconButton>}</div>,
    VIDEO: <div>{(pageActive("VIDEO") || props.edit) && <IconButton className={iconClassname(currentPage() === "VIDEO")} onClick={() => { setPageIndex(indexOfPage("VIDEO")); }}>{(currentPage() === "VIDEO") ? <PiVideoFill size={16} /> : <PiVideoDuotone size={16} />}</IconButton>}</div>,
    GIFT: <div>{(pageActive("GIFT") || props.edit) && <IconButton className={iconClassname(currentPage() === "GIFT")} onClick={() => { setPageIndex(indexOfPage("GIFT")); }}>{(currentPage() === "GIFT") ? <PiGiftFill size={16} /> : <PiGiftDuotone size={16} />}</IconButton>}</div>,
    GREETING: <div> <IconButton className={iconClassname(currentPage() === "GREETING")} onClick={() => { setPageIndex(indexOfPage("GREETING")); }}>{(currentPage() === "GREETING") ? <PiChatCircleDotsFill size={16} /> : <PiChatCircleDotsDuotone size={16} />}</IconButton></div>,
  } as { [key in PageType]: React.ReactNode };

  return (
    <EditContextProviderComponent>
      <div className={`h-view relative ${props.bg}`}>
        <div className={`transition-out ${(currentPage() !== "COVER") ? "duration-[2s]" : "duration-0"} ${(currentPage() !== "COVER") ? "-top-[3000px]" : "top-0"} overflow-clip h-full w-full fixed left-0 z-50 flex justify-center items-stretch`}>
          <div className="w-full h-full md:max-w-[500px] overflow-clip">
            <props.Cover />
          </div>
        </div>
        <div className={`z-40 transition-all duration-[0.5s] fixed left-0 h-view w-full no-bar flex justify-center items-stretch`}>
          <div className="w-full h-full md:max-w-[500px] overflow-clip relative">
            <div className={`transition-all duration-[1s] absolute bottom-2 right-2 z-30 flex flex-col items-end gap-3`} >
              <IconButton onClick={copyShareText} className={`!rounded-full ${props.navBg} ${props.navFg} backdrop-blur !min-h-8 !min-w-8 !max-h-8 !max-w-8`}><PiShareFatDuotone className="w-full" /></IconButton>
              <MusicPlayer url={props.url} edit={props.edit} music={props.data.detail!.music} />
            </div>
            <div className={`transition-all duration-[1s] absolute z-30 bottom-2 ${navShow ? "left-2" : "-left-32"} h-auto w-9 p-0.5 flex-col rounded-full backdrop-blur shadow-md ${(currentPage() !== "COVER") ? "opacity-100" : "opacity-0"} ${props.navBg}`}>
              {pages.map((page, index) => (
                <div key={index}>
                  {navigatorMap[page]}
                </div>
              ))}
            </div>
            {!navShow && <div onClick={() => {
              setNavShow(true);
              start();
            }} className="absolute z-30 bottom-0 left-0 h-view w-24 cursor-pointer" />
            }
            <div>
              {props.children}
            </div>
          </div>
        </div>
        {props.Background && <div className="fixed top-0 left-0 w-full h-full hidden md:block">
          <props.Background />
        </div>}
      </div>
    </EditContextProviderComponent>
  );
}