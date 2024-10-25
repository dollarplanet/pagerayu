import {createContext} from "react";
import {useModal} from "./use-modal";

export const GalleryFormModalContext = createContext<ReturnType<typeof useModal> | undefined>(undefined);

export function GalleryFormModalContextProvider({children}: any) {
  const value = useModal();

  return <GalleryFormModalContext.Provider value={value}>{children}</GalleryFormModalContext.Provider>;
}