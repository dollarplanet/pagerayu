import {createContext} from "react";
import {useModal} from "./use-modal";

export const EditorModalContext = createContext<ReturnType<typeof useModal> | undefined>(undefined);

export function EditorModalContextProvider({children}: any) {
  const value = useModal();

  return <EditorModalContext.Provider value={value}>{children}</EditorModalContext.Provider>;
}