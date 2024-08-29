import {createContext, Dispatch, SetStateAction, useState} from "react";

type CoverContextType = {
  editOnCover: boolean;
  setEditOnCover: Dispatch<SetStateAction<boolean>>;
  snowReady: boolean;
  setSnowReady: Dispatch<SetStateAction<boolean>>;
}

export const CoverContext = createContext<CoverContextType | undefined>(undefined);

export function CoverContextProvider({children}: any) {
  const [snowReady, setSnowReady] = useState(false);
  const [editOnCover, setEditOnCover] = useState(false);

  return (
    <CoverContext.Provider value={{setSnowReady, snowReady, editOnCover, setEditOnCover}}>
      {children}
    </CoverContext.Provider>
  );
}