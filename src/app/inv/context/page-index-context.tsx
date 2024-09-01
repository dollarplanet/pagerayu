"use client";

import {TouchEvent, useRef, useState, WheelEvent, createContext} from "react";

function usePageIndex() {
  const [touchStart, setTouchStart] = useState(null as number | null);
  const [touchEnd, setTouchEnd] = useState(null as number | null);
  const [page, setPage] = useState(0);
  const maxPage = useRef(6);
  const minPage = 0;
  const lastScrollTime = useRef(Date.now());

  const minSwipeDistance = 50;

  const onTouchStart = (e: TouchEvent<HTMLElement>) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientY);
  };

  const onTouchMove = (e: TouchEvent<HTMLElement>) => setTouchEnd(e.targetTouches[0].clientY);

  const onTouchEnd = () => {
    if(!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isUpSwipe = distance > minSwipeDistance;
    const isDownSwipe = distance < -minSwipeDistance;

    if(isUpSwipe) {
      if(page === maxPage.current) return;
      setPage(prev => prev + 1);
    } else if(isDownSwipe) {
      if(page === minPage) return;
      setPage(prev => prev - 1);
    }
  };

  const onWheel = (e: WheelEvent<HTMLElement>) => {
    if ((Date.now() - lastScrollTime.current) < 1000) return;
    lastScrollTime.current = Date.now();

    if(e.deltaY > 0) {
      if(page === maxPage.current) return;
      setPage(prev => prev + 1);
    } else if(e.deltaY < 0) {
      if(page === minPage) return;
      setPage(prev => prev - 1);
    }
  };

  const openCover = async () => {
    try {
      await document.documentElement.requestFullscreen();
      await screen.orientation.lock("portrait");
    } finally { 
      setPage(1);
    }
  };

  return {
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    onWheel,
    setPage,
    openCover,
    maxPage,
    page,
  };
}

export const PageIndexContext = createContext<ReturnType<typeof usePageIndex> | undefined>(undefined);

export function PageIndexProvider(props: {children: React.ReactNode}) {
  const value = usePageIndex();
  return <PageIndexContext.Provider value={value}>
    {props.children}
  </PageIndexContext.Provider>;
}