import {createContext} from "react";
import {useModal} from "./use-modal";

export const DateModalContext = createContext<ReturnType<typeof useModal> | undefined>(undefined);

export function DateModalContextProvider({children}: any) {
  const value = useModal();

  return <DateModalContext.Provider value={value}>{children}</DateModalContext.Provider>;
}