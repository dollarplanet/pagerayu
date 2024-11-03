import {createContext} from "react";
import {useModal} from "./use-modal";

export const BrideFormModalContext = createContext<ReturnType<typeof useModal> | undefined>(undefined);

export function BrideFormModalContextProvider({children}: any) {
  const value = useModal();

  return <BrideFormModalContext.Provider value={value}>{children}</BrideFormModalContext.Provider>;
}