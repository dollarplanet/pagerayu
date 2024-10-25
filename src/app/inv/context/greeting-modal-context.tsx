import {createContext} from "react";
import {useModal} from "./use-modal";

export const GreetingModalContext = createContext<ReturnType<typeof useModal> | undefined>(undefined);

export function GreetingModalContextProvider({children}: any) {
  const value = useModal();

  return <GreetingModalContext.Provider value={value}>{children}</GreetingModalContext.Provider>;
}