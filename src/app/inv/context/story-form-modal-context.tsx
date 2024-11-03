import {createContext} from "react";
import {useModal} from "./use-modal";

export const StoryFormModalContext = createContext<ReturnType<typeof useModal> | undefined>(undefined);

export function StoryFormModalContextProvider({children}: any) {
  const value = useModal();

  return <StoryFormModalContext.Provider value={value}>{children}</StoryFormModalContext.Provider>;
}