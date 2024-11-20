import {createContext} from "react";
import {useModal} from "./use-modal";

export const DeleteModalContext = createContext<ReturnType<typeof useModal> | undefined>(undefined);

export function DeleteModalContextProvider({children}: any) {
  const value = useModal();

  return <DeleteModalContext.Provider value={value}>{children}</DeleteModalContext.Provider>;
}