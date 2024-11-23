import {createContext} from "react";
import {useModal} from "./use-modal";

export const DeleteGreetingModalContext = createContext<ReturnType<typeof useModal> | undefined>(undefined);

export function DeleteGreetingModalContextProvider({children}: any) {
  const value = useModal();

  return <DeleteGreetingModalContext.Provider value={value}>{children}</DeleteGreetingModalContext.Provider>;
}