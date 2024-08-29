import {createContext, Dispatch, SetStateAction, useState} from "react";

type CoverContextType = {
  opened: boolean;
  setOpened: Dispatch<SetStateAction<boolean>>;
  snowReady: boolean;
  setSnowReady: Dispatch<SetStateAction<boolean>>;
}

export const CoverContext = createContext<CoverContextType | undefined>(undefined);

export function CoverContextProvider({children}: any) {
  const [opened, setOpened] = useState(false);
  const [snowReady, setSnowReady] = useState(false);

  return (
    <CoverContext.Provider value={{opened, setOpened, setSnowReady, snowReady}}>
      {children}
    </CoverContext.Provider>
  );
}