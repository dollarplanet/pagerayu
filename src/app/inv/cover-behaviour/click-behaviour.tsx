"use client";

import IconButton from "@/components/icon-button";
import {PiBirdDuotone, PiBirdFill, PiChatCircleDotsDuotone, PiChatCircleDotsFill, PiConfettiDuotone, PiConfettiFill, PiEnvelopeDuotone, PiEnvelopeFill, PiGiftDuotone, PiGiftFill, PiHandshakeDuotone, PiHandshakeFill, PiHeartDuotone, PiHeartFill, PiImageDuotone, PiImageFill, PiShareFatDuotone, PiSpadeDuotone, PiSpadeFill, PiVideoDuotone, PiVideoFill, } from "react-icons/pi";
import Snow from "../components/snow";
import {useContext, useEffect} from "react";
import {PageIndexContext, PageType} from "../context/page-index-context";
import {FullInvitation} from "../actions/get-full-invitation-action";
import dynamic from "next/dynamic";
import {ShareModalContext} from "../context/share-modal-context";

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
  const {currentPage, setPageIndex, indexOfPage, pageActive, setPages, pages} = useContext(PageIndexContext)!;
  const {openModal: share} = useContext(ShareModalContext)!;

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
    return `cursor-pointer !rounded-full transition-all ${props.navFg} ${selected && props.navBg}`;
  };

  const navigatorMap = {
    OPENING: <IconButton className={iconClassname(currentPage() == "OPENING")} onClick={() => setPageIndex(indexOfPage("OPENING"))}>{(currentPage() === "OPENING") ? <PiEnvelopeFill size={20} /> : <PiEnvelopeDuotone size={20} />}</IconButton>,
    MAN: <IconButton className={iconClassname(currentPage() == "MAN")} onClick={() => setPageIndex(indexOfPage("MAN"))}>{(currentPage() === "MAN") ? <PiSpadeFill size={20} /> : <PiSpadeDuotone size={20} />}</IconButton>,
    WOMAN: <IconButton className={iconClassname(currentPage() == "WOMAN")} onClick={() => setPageIndex(indexOfPage("WOMAN"))}>{(currentPage() === "WOMAN") ? <PiHeartFill size={20} /> : <PiHeartDuotone size={20} />}</IconButton>,
    GALLERY: <div>{(pageActive("GALLERY") || props.edit) && <IconButton className={iconClassname(currentPage() == "GALLERY")} onClick={() => setPageIndex(indexOfPage("GALLERY"))}>{(currentPage() === "GALLERY") ? <PiImageFill size={20} /> : <PiImageDuotone size={20} />}</IconButton>}</div>,
    CONTRACT: <IconButton className={iconClassname(currentPage() == "CONTRACT")} onClick={() => setPageIndex(indexOfPage("CONTRACT"))}>{(currentPage() === "CONTRACT") ? <PiHandshakeFill size={20} /> : <PiHandshakeDuotone size={20} />}</IconButton>,
    RECEPTION: <IconButton className={iconClassname(currentPage() == "RECEPTION")} onClick={() => setPageIndex(indexOfPage("RECEPTION"))}>{(currentPage() === "RECEPTION") ? <PiConfettiFill size={20} /> : <PiConfettiDuotone size={20} />}</IconButton>,
    STORY: <div>{(pageActive("STORY") || props.edit) && <IconButton className={iconClassname(currentPage() == "STORY")} onClick={() => setPageIndex(indexOfPage("STORY"))}>{(currentPage() === "STORY") ? <PiBirdFill size={20} /> : <PiBirdDuotone size={20} />}</IconButton>}</div>,
    VIDEO: <div>{(pageActive("VIDEO") || props.edit) && <IconButton className={iconClassname(currentPage() == "VIDEO")} onClick={() => setPageIndex(indexOfPage("VIDEO"))}>{(currentPage() === "VIDEO") ? <PiVideoFill size={20} /> : <PiVideoDuotone size={20} />}</IconButton>}</div>,
    GIFT: <div>{(pageActive("GIFT") || props.edit) && <IconButton className={iconClassname(currentPage() == "GIFT")} onClick={() => setPageIndex(indexOfPage("GIFT"))}>{(currentPage() === "GIFT") ? <PiGiftFill size={20} /> : <PiGiftDuotone size={20} />}</IconButton>}</div>,
    GREETING: <div> <IconButton className={iconClassname(currentPage() == "GREETING")} onClick={() => setPageIndex(indexOfPage("GREETING"))}>{(currentPage() === "GREETING") ? <PiChatCircleDotsFill size={20} /> : <PiChatCircleDotsDuotone size={20} />}</IconButton></div>,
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
        <div className={`transition-all duration-[0.5s] flex flex-col fixed bottom-0 right-0 md:${(currentPage() != "COVER") ? "right-[500px]" : "right-0"} ${(currentPage() != "COVER") ? "opacity-100" : "opacity-0"} p-4 w-full md:w-20 md:h-view z-30 items-end gap-1`}>
          <div className="relative flex flex-col md:flex-col-reverse items-end gap-3">
            <IconButton onClick={copyShareText} className={`!rounded-full ${props.navBg} ${props.navFg} backdrop-blur !min-h-8 !min-w-8 !max-h-8 !max-w-8`}><PiShareFatDuotone className="w-full" /></IconButton>
            <MusicPlayer url={props.url} edit={props.edit} music={props.data.detail!.music} />
          </div>
          <div className="flex-1" />
          <div className={`relative flex items-center justify-center h-11 w-auto md:h-auto md:w-11 flex-row md:flex-col rounded-full backdrop-blur shadow-md px-1 md:py-1 md:px-0 ${props.navBg}`}>
            {pages.map((page, index) => (
              <div className="flex w-full h-full items-center justify-center" key={index}>
                {navigatorMap[page]}
              </div>
            ))}
          </div>
        </div>
        <div>
          {props.children}
        </div>
      </div>
    </div>
  );
}