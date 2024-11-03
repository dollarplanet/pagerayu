import {createContext, Dispatch, SetStateAction, useState} from "react";
import {useModal} from "./use-modal";
import {payment} from "@prisma/client";

type Props = {
  payment: payment[],
  setPayment: Dispatch<SetStateAction<payment[]>>,
}

export const GiftFormModalContext = createContext<(ReturnType<typeof useModal> & Props) | undefined>(undefined);

export function GiftFormModalContextProvider({children}: any) {
  const [payment, setPayment] = useState<payment[]>([]);
  const value = useModal();

  return <GiftFormModalContext.Provider value={{...value, payment, setPayment}}>{children}</GiftFormModalContext.Provider>;
}