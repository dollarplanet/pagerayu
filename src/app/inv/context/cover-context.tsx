import {createContext, Dispatch, SetStateAction, useState} from "react";

type CoverContextType = {
  opened: boolean;
  setOpened: Dispatch<SetStateAction<boolean>>;
}

export const CoverContext = createContext<CoverContextType | undefined>(undefined);

export function CoverContextProvider({children}: any) {
  const [opened, setOpened] = useState(false);

  return (
    <CoverContext.Provider value={{opened, setOpened}}>
      {children}
    </CoverContext.Provider>
  );
}