import {createContext} from "react";
import {useModal} from "./use-modal";

export const DeleteGalleryModalContext = createContext<ReturnType<typeof useModal> | undefined>(undefined);

export function DeleteGalleryModalContextProvider({children}: any) {
  const value = useModal();

  return <DeleteGalleryModalContext.Provider value={value}>{children}</DeleteGalleryModalContext.Provider>;
}