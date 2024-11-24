"use client";

import { createContext, useEffect, useState } from "react";

type ScreenContextType = {
  width: number;
  height: number;
  requestFullscreen: () => Promise<void>;
}

export const ScreenContext = createContext<ScreenContextType | undefined>(undefined);

export function ScreenContextProvider({ children }: any) {
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);

  const updateDimensions = () => {
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);
  };

  useEffect(() => {
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  useEffect(() => {
    updateDimensions();
  }, []);

  const requestFullscreen = async () => {
    try {
      await document.documentElement.requestFullscreen();
      if ((width <= 480) || (height <= 480)) {
        await screen.orientation.lock("portrait");
      }
    } catch {
      // do nothing
    }
  };

  return (
    <ScreenContext.Provider value={{ width, height, requestFullscreen }}>
      {children}
    </ScreenContext.Provider>
  );
}