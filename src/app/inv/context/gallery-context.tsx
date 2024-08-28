import {createContext, Dispatch, SetStateAction, useState} from "react";

type GalleryContextType = {
  index: number;
  setIndex: Dispatch<SetStateAction<number>>;
}

export const GalleryContext = createContext<GalleryContextType | undefined>(undefined);

export function GalleryContextProvider({children}: any) {
  const [index, setIndex] = useState(0);

  return (
    <GalleryContext.Provider value={{index, setIndex}}>
      {children}
    </GalleryContext.Provider>
  );
}