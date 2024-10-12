import {createContext, Dispatch, SetStateAction, useState} from "react";

type StoryContextType = {
  index: number;
  setIndex: Dispatch<SetStateAction<number>>;
}

export const StoryContext = createContext<StoryContextType | undefined>(undefined);

export function StoryContextProvider({children}: any) {
  const [index, setIndex] = useState(0);

  return (
    <StoryContext.Provider value={{index, setIndex}}>
      {children}
    </StoryContext.Provider>
  );
}