import {createContext} from "react";
import {useModal} from "./use-modal";

export const VideoModalContext = createContext<ReturnType<typeof useModal> | undefined>(undefined);

export function VideoModalContextProvider({children}: any) {
  const value = useModal();

  return <VideoModalContext.Provider value={value}>{children}</VideoModalContext.Provider>;
}