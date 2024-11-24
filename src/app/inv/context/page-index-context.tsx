"use client";

import { TouchEvent, useRef, useState, WheelEvent, createContext, useCallback, useContext, useEffect, useLayoutEffect } from "react";
import { MusicModalContext } from "./music-form-modal-context";
import { FullscreenModalContext } from "./fullscreen-modal-context";
import { ScreenContext } from "./screen-context";

export type PageType = "COVER" | "OPENING" | "MAN" | "WOMAN" | "GALLERY" | "CONTRACT" | "RECEPTION" | "STORY" | "VIDEO" | "GIFT" | "GREETING";

function usePageIndex() {
  const [touchStart, setTouchStart] = useState(null as number | null);
  const [touchEnd, setTouchEnd] = useState(null as number | null);
  const [pages, setPages] = useState<PageType[]>([]);
  const [pageIndex, setPageIndex] = useState(0);
  const lastScrollTime = useRef(Date.now());
  const { setPlaying } = useContext(MusicModalContext)!;
  const [isLast, setIsLast] = useState(false);
  const [isFirst, setIsFirst] = useState(false);
  const {fullscreenConfirm, fullscreenConfirmClose} = useContext(FullscreenModalContext)!;
  const {requestFullscreen} = useContext(ScreenContext)!;

  useEffect(() => {
    setIsLast((pages.length - 1) === pageIndex);
    setIsFirst(pageIndex === 1);
  }, [pageIndex, pages]);

  const fullscreenListener = () => {
    const isFullscreen = document.fullscreenElement !== null;
    if ((pageIndex > 0) && !isFullscreen) {
      fullscreenConfirm();
    } else {
      fullscreenConfirmClose();
    }
  };

  useLayoutEffect(() => {
    document.addEventListener("fullscreenchange", fullscreenListener);

    return () => document.removeEventListener("fullscreenchange", fullscreenListener);
  });

  const minSwipeDistance = 50;

  const onTouchStart = (e: TouchEvent<HTMLElement>) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientY);
  };

  const onTouchMove = (e: TouchEvent<HTMLElement>) => setTouchEnd(e.targetTouches[0].clientY);

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isUpSwipe = distance > minSwipeDistance;
    const isDownSwipe = distance < -minSwipeDistance;

    if (isUpSwipe) {
      if (pageIndex === (pages.length - 1)) return;
      setPageIndex(prev => prev + 1);
    } else if (isDownSwipe) {
      if (pageIndex === 0) return;
      setPageIndex(prev => prev - 1);
    }
  };

  const onWheel = (e: WheelEvent<HTMLElement>) => {
    if ((Date.now() - lastScrollTime.current) < 1000) return;
    lastScrollTime.current = Date.now();

    if (e.deltaY > 0) {
      if (pageIndex === (pages.length - 1)) return;
      setPageIndex(prev => prev + 1);
    } else if (e.deltaY < 0) {
      if (pageIndex === 0) return;
      setPageIndex(prev => prev - 1);
    }
  };

  const openCover = async () => {
    try {
      setPlaying(!(process.env.NEXT_PUBLIC_DEVELOPMENT));
      await requestFullscreen();
    } catch {
      // do nothing
    } finally {
      setPageIndex(1);
    }
  };

  const currentPage = useCallback(() => {
    if (!pageIndex || !pages) return "COVER";
    return pages[pageIndex];
  }, [pageIndex, pages]);

  const indexOfPage = (current: PageType) => {
    return pages.indexOf(current);
  };

  const pageActive = (current: PageType) => {
    return pages.includes(current);
  };

  return {
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    onWheel,
    openCover,
    currentPage,
    setPageIndex,
    setPages,
    indexOfPage,
    pageActive,
    pages,
    isLast,
    isFirst,
  };
}

export const PageIndexContext = createContext<ReturnType<typeof usePageIndex> | undefined>(undefined);

export function PageIndexProvider(props: { children: React.ReactNode }) {
  const value = usePageIndex();
  return <PageIndexContext.Provider value={value}>
    {props.children}
  </PageIndexContext.Provider>;
}