import {createContext} from "react";
import useModal from "./use-modal";

export const MusicModalContext = createContext<ReturnType<typeof useModal> | undefined>(undefined);

export function MusicModalContextProvider({children}: any) {
  const value = useModal();

  return <MusicModalContext.Provider value={value}>{children}</MusicModalContext.Provider>;
}