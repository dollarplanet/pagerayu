import {createContext} from "react";
import {useModal} from "./use-modal";

export const CoverFormModalContext = createContext<ReturnType<typeof useModal> | undefined>(undefined);

export function CoverFormModalContextProvider({children}: any) {
  const value = useModal();

  return <CoverFormModalContext.Provider value={value}>{children}</CoverFormModalContext.Provider>;
}