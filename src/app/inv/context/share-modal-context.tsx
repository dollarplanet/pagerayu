import {createContext} from "react";
import {useModal} from "./use-modal";

export const ShareModalContext = createContext<ReturnType<typeof useModal> | undefined>(undefined);

export function ShareModalContextProvider({children}: any) {
  const value = useModal();

  return <ShareModalContext.Provider value={value}>{children}</ShareModalContext.Provider>;
}